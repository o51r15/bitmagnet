package metadataagents

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"sync/atomic"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/classifier/classification"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

// flakyProvider answers "no match" while healthy and 500 while failing.
func flakyProvider(t *testing.T, failing *atomic.Bool, hits *atomic.Int64) *httptest.Server {
	t.Helper()

	return httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		hits.Add(1)

		if failing.Load() {
			http.Error(w, `{"error":"Metadata provider request failed"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`{"MediaContainer":{"Metadata":[]}}`))
	}))
}

func withClock(t *testing.T, start time.Time) *time.Time {
	t.Helper()

	now := start
	prev := nowFunc
	nowFunc = func() time.Time { return now }

	t.Cleanup(func() { nowFunc = prev })

	return &now
}

func TestAgentErrorsDoNotFailTheLookup(t *testing.T) {
	now := withClock(t, time.Date(2026, 12, 1, 12, 0, 0, 0, time.UTC))

	var failing atomic.Bool
	failing.Store(true)

	var hitsA, hitsB atomic.Int64

	a := flakyProvider(t, &failing, &hitsA)
	defer a.Close()

	b := fakeProvider(t, map[string]plexMetadata{"m-1": {RatingKey: "m-1", Title: "Heat", Year: 1995}}, &hitsB)
	defer b.Close()

	chain := testChain(
		Row{ID: 1, Kind: KindPlex, Name: "A", URL: a.URL, Source: "a", ContentTypes: "movie", Enabled: true, RatePerSecond: 50},
		Row{ID: 2, Kind: KindPlex, Name: "B", URL: b.URL, Source: "b", ContentTypes: "movie", Enabled: true, RatePerSecond: 50},
	)
	ctx := context.Background()
	movie := model.NewNullContentType(model.ContentTypeMovie)

	// A fails, B still answers and its match is kept.
	c, err := chain.Search(ctx, NewQuery(movie, "Heat", 1995))
	if err != nil || c.Source != "b" {
		t.Fatalf("B should answer when A fails: %+v %v", c, err)
	}

	// A fails and B has nothing: not a failure, a wait (looked up again later).
	_, err = chain.Search(ctx, NewQuery(movie, "Nothing Like It", 0))

	w, ok := AsWait(err)
	if !ok || !w.Unavailable || w.Agent != "A" || !w.Until.Equal(now.Add(retryAfterError)) {
		t.Fatalf("want an unavailable wait for A at +15m, got %v", err)
	}

	if errors.Is(err, classification.ErrUnmatched) {
		t.Error("a failed lookup must not count as a miss")
	}

	// Five errors in a row pause A for 10 minutes.
	for range pauseAfter - 2 {
		_, _ = chain.Search(ctx, NewQuery(movie, "Nothing Like It", 0))
	}

	st, _ := chain.Statuses(ctx)
	if st[0].PausedUntil == nil || !st[0].PausedUntil.Equal(now.Add(pauseBase)) || st[0].LastError == "" {
		t.Fatalf("A should be paused for %v with its error shown: %+v", pauseBase, st[0])
	}

	// While paused A is not asked at all; B is, and the wait ends with the pause.
	before := hitsA.Load()

	_, err = chain.Search(ctx, NewQuery(movie, "Nothing Like It", 0))
	if w, ok := AsWait(err); !ok || !w.Until.Equal(now.Add(pauseBase)) {
		t.Fatalf("want a wait until the pause ends, got %v", err)
	}

	if hitsA.Load() != before {
		t.Error("a paused agent was asked")
	}

	// After the pause A is tried again; failing again pauses it twice as long
	// once it reaches five errors.
	*now = now.Add(pauseBase + time.Second)

	for range pauseAfter {
		_, _ = chain.Search(ctx, NewQuery(movie, "Nothing Like It", 0))
	}

	st, _ = chain.Statuses(ctx)
	if st[0].PausedUntil == nil || !st[0].PausedUntil.Equal(now.Add(2*pauseBase)) {
		t.Fatalf("second pause should be %v: %+v", 2*pauseBase, st[0].PausedUntil)
	}

	// A recovers: once its pause is over, a clean answer clears everything.
	failing.Store(false)
	*now = now.Add(2*pauseBase + time.Second)

	if _, err := chain.Search(ctx, NewQuery(movie, "Nothing Like It", 0)); !errors.Is(err, classification.ErrUnmatched) {
		t.Fatalf("healthy agents with no match should give a plain miss, got %v", err)
	}

	st, _ = chain.Statuses(ctx)
	if st[0].PausedUntil != nil || st[0].LastError != "" || chain.agents[0].pauses.Load() != 0 {
		t.Errorf("recovered agent should be clear: %+v", st[0])
	}
}

func TestPauseBackoffIsCapped(t *testing.T) {
	now := time.Date(2026, 12, 1, 12, 0, 0, 0, time.UTC)
	a := &liveAgent{}

	var until time.Time

	for range 10 * pauseAfter {
		until, _ = a.failed(now)
	}

	if got := until.Sub(now); got != pauseMax {
		t.Errorf("pause should stop growing at %v, got %v", pauseMax, got)
	}
}

func TestCancelledLookupIsNotAnAgentError(t *testing.T) {
	var failing atomic.Bool

	var hits atomic.Int64

	a := flakyProvider(t, &failing, &hits)
	defer a.Close()

	chain := testChain(Row{ID: 1, Kind: KindPlex, Name: "A", URL: a.URL, Source: "a", ContentTypes: "movie", Enabled: true, RatePerSecond: 50})

	ctx, cancel := context.WithCancel(context.Background())
	cancel()

	_, err := chain.Search(ctx, NewQuery(model.NewNullContentType(model.ContentTypeMovie), "Heat", 1995))
	if !errors.Is(err, context.Canceled) {
		t.Fatalf("want the cancellation back, got %v", err)
	}

	if chain.agents[0].failures.Load() != 0 {
		t.Error("a cancelled lookup must not count against the agent")
	}
}

// Each agent has its own daily limit for backfill and for new torrents, counted
// separately; a blank (0) limit never stops it.
func TestSeparateLimitsForNewTorrentsAndBackfill(t *testing.T) {
	var failing atomic.Bool

	var hits atomic.Int64

	a := flakyProvider(t, &failing, &hits) // healthy: every lookup is one request, no match
	defer a.Close()

	chain := testChain(Row{ID: 1, Kind: KindPlex, Name: "Hardcover", URL: a.URL, Source: "a", ContentTypes: "movie", Enabled: true, RatePerSecond: 50, BacklogCap: 6})
	movie := model.NewNullContentType(model.ContentTypeMovie)
	backlog := ForBacklog(context.Background())

	// Backfill stops once another lookup (2 requests) would pass its 6.
	for i := 0; ; i++ {
		// A different title each time: a repeated miss is answered from memory.
		_, err := chain.Search(backlog, NewQuery(movie, fmt.Sprintf("Nothing %d", i), 0))
		if w, ok := AsWait(err); ok {
			if w.Until.IsZero() {
				t.Fatal("a limit must say when it resets")
			}

			break
		}

		if i > 20 {
			t.Fatal("backfill never stopped at its limit")
		}
	}

	if got := chain.agents[0].backlogRequests.Load(); got != 5 {
		t.Fatalf("backfill should stop at 5 of 6 calls (the next lookup needs 2), used %d", got)
	}

	if blocked := chain.BacklogBlocked(context.Background(), []string{"movie"}); blocked["movie"].Reason != "limit" {
		t.Errorf("movies should be blocked for backfill: %+v", blocked)
	}

	// New torrents have no limit set: they keep going, on their own counter.
	for i := range 20 {
		if _, err := chain.Search(context.Background(), NewQuery(movie, fmt.Sprintf("New %d", i), 0)); !errors.Is(err, classification.ErrUnmatched) {
			t.Fatalf("new torrents should not be limited, got %v", err)
		}
	}

	if got := chain.agents[0].requests.Load(); got != 20 {
		t.Errorf("new-torrent calls counted separately: %d", got)
	}

	st, _ := chain.Statuses(context.Background())
	if st[0].WaitUntil != nil || st[0].BacklogWaitUntil == nil || st[0].Today.BacklogRequests != 5 {
		t.Errorf("status should show only the backfill limit reached: %+v", st[0])
	}

	// A limit for new torrents works the same way.
	// At 20 of 21 calls another lookup (up to 2 calls) no longer fits.
	chain.agents[0].row.DailyCap = 21

	_, err := chain.Search(context.Background(), NewQuery(movie, "One More", 0))
	if _, ok := AsWait(err); !ok {
		t.Fatalf("at 20 of 21 the next new-torrent lookup should wait, got %v", err)
	}
}
