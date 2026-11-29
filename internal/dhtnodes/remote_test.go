package dhtnodes

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/dhtcrawler"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"go.uber.org/zap"
)

// fakeMain answers the node API from memory and can be taken down.
type fakeMain struct {
	down    atomic.Bool
	status  atomic.Int32 // non-zero: reply with this status
	mu      sync.Mutex
	known   map[protocol.ID]bool
	scrapes map[protocol.ID]Scrape
	calls   map[string]int
}

func newFakeMain(t *testing.T) (*fakeMain, *Client) {
	t.Helper()

	f := &fakeMain{known: map[protocol.ID]bool{}, scrapes: map[protocol.ID]Scrape{}, calls: map[string]int{}}
	srv := httptest.NewServer(f)
	t.Cleanup(srv.Close)

	c, err := NewClient(srv.URL, TokenPrefix+"x")
	if err != nil {
		t.Fatal(err)
	}

	return f, c
}

func (f *fakeMain) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	path := r.URL.Path[len(APIPrefix):]

	f.mu.Lock()
	f.calls[path]++
	f.mu.Unlock()

	if f.down.Load() {
		w.WriteHeader(http.StatusBadGateway)
		return
	}

	if s := f.status.Load(); s != 0 {
		w.WriteHeader(int(s))
		_ = json.NewEncoder(w).Encode(ErrorResponse{Error: "nope"})

		return
	}

	f.mu.Lock()
	defer f.mu.Unlock()

	switch path {
	case "/triage":
		var req TriageRequest
		_ = json.NewDecoder(r.Body).Decode(&req)

		out := TriageResponse{}

		for _, h := range req.Hashes {
			if f.known[h] {
				out.Scrape = append(out.Scrape, h)
			} else {
				out.GetPeers = append(out.GetPeers, h)
			}
		}

		_ = json.NewEncoder(w).Encode(out)
	case "/torrents":
		var req TorrentsRequest
		_ = json.NewDecoder(r.Body).Decode(&req)

		for _, t := range req.Torrents {
			f.known[t.InfoHash] = true
		}

		_ = json.NewEncoder(w).Encode(TorrentsResponse{Persisted: len(req.Torrents)})
	case "/scrapes":
		var req ScrapesRequest
		_ = json.NewDecoder(r.Body).Decode(&req)

		saved := 0

		for _, s := range req.Scrapes {
			if f.known[s.InfoHash] { // like the main: unknown torrents are skipped
				f.scrapes[s.InfoHash] = s
				saved++
			}
		}

		_ = json.NewEncoder(w).Encode(ScrapesResponse{Saved: saved})
	default:
		w.WriteHeader(http.StatusNoContent)
	}
}

func (f *fakeMain) count() (known, scrapes int) {
	f.mu.Lock()
	defer f.mu.Unlock()

	return len(f.known), len(f.scrapes)
}

func torrentModel(b byte) model.Torrent {
	h := protocol.ID{b, 0xee}

	return model.Torrent{InfoHash: h, Name: "t", FilesStatus: model.FilesStatusSingle,
		Sources: []model.TorrentsTorrentSource{{Source: "dht", InfoHash: h}}}
}

func waitFor(t *testing.T, what string, cond func() bool) {
	t.Helper()

	deadline := time.Now().Add(5 * time.Second)
	for !cond() {
		if time.Now().After(deadline) {
			t.Fatalf("timed out waiting for %s", what)
		}

		time.Sleep(10 * time.Millisecond)
	}
}

func TestRemoteStoreBuffersThroughAnOutage(t *testing.T) {
	f, c := newFakeMain(t)
	r := NewRemoteStore(c, 3, zap.NewNop().Sugar())
	r.sleep = func(ctx context.Context, _ time.Duration) bool { return sleepCtx(ctx, 20*time.Millisecond) }

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	// Main up: triage is the main's answer.
	got, err := r.Triage(ctx, []protocol.ID{{1}})
	if err != nil || got[protocol.ID{1}] != dhtcrawler.TriageGetPeers {
		t.Fatalf("triage: %v %v", got, err)
	}

	// Main down: triage falls back to fetching everything; torrents buffer.
	f.down.Store(true)

	got, err = r.Triage(ctx, []protocol.ID{{2}, {3}})
	if err != nil || len(got) != 2 || !r.down.Load() {
		t.Fatalf("triage while down: %v %v down=%v", got, err, r.down.Load())
	}

	res, _ := r.PersistTorrents(ctx, []model.Torrent{torrentModel(1), torrentModel(2)})
	_, _ = r.PersistScrapes(ctx, []dhtcrawler.Scrape{{InfoHash: torrentModel(1).InfoHash, Seeders: 4}})

	if res.Persisted != 2 {
		t.Fatalf("buffered %d", res.Persisted)
	}

	go r.RunSender(ctx)

	// Buffer full: the third fits, the fourth is dropped, fetching pauses.
	res, _ = r.PersistTorrents(ctx, []model.Torrent{torrentModel(3), torrentModel(4)})
	if res.Persisted != 1 {
		t.Fatalf("over capacity persisted %d", res.Persisted)
	}

	if got, _ := r.Triage(ctx, []protocol.ID{{5}}); len(got) != 0 || !r.Stats(Stats{}).MetaInfoPaused {
		t.Fatalf("full buffer still fetching: %v", got)
	}

	if known, _ := f.count(); known != 0 {
		t.Fatal("sent while the main was down")
	}

	// Main back: the buffer empties, torrents before scrapes, and fetching resumes.
	f.down.Store(false)

	waitFor(t, "buffer to drain", func() bool { return r.Stats(Stats{}).Buffered == 0 })
	waitFor(t, "scrape to arrive", func() bool { _, s := f.count(); return s == 1 })

	if known, _ := f.count(); known != 3 {
		t.Fatalf("main knows %d torrents, want 3", known)
	}

	st := r.Stats(Stats{})
	if st.TorrentsSent != 3 || st.Dropped != 1 || !st.MainReachable {
		t.Fatalf("stats = %+v", st)
	}

	if got, _ := r.Triage(ctx, []protocol.ID{torrentModel(1).InfoHash}); got[torrentModel(1).InfoHash] != dhtcrawler.TriageScrape {
		t.Fatalf("after recovery: %v", got)
	}
}

func TestRemoteStoreStopsOnRevokedToken(t *testing.T) {
	f, c := newFakeMain(t)
	r := NewRemoteStore(c, 10, zap.NewNop().Sugar())

	f.status.Store(http.StatusUnauthorized)

	if _, err := r.Triage(context.Background(), []protocol.ID{{1}}); err == nil {
		t.Fatal("revoked token accepted")
	}

	select {
	case err := <-r.Fatal():
		if !IsFatal(err) {
			t.Fatalf("not fatal: %v", err)
		}
	case <-time.After(time.Second):
		t.Fatal("no fatal signal")
	}
}

func TestRemoteStoreDropsRejectedBatches(t *testing.T) {
	f, c := newFakeMain(t)
	r := NewRemoteStore(c, 10, zap.NewNop().Sugar())

	_, _ = r.PersistTorrents(context.Background(), []model.Torrent{torrentModel(1)})

	f.status.Store(http.StatusRequestEntityTooLarge)

	if err := r.Drain(context.Background()); err != nil {
		t.Fatal(err)
	}

	if st := r.Stats(Stats{}); st.Buffered != 0 || st.Dropped != 1 {
		t.Fatalf("stats = %+v", st)
	}
}

func TestRecoveryClearsLastError(t *testing.T) {
	f, c := newFakeMain(t)
	r := NewRemoteStore(c, 10, zap.NewNop().Sugar())
	f.down.Store(true)

	_, _ = r.Triage(context.Background(), []protocol.ID{{1}})

	if r.Stats(Stats{}).LastError == "" {
		t.Fatal("error while down not recorded")
	}

	f.down.Store(false)
	r.MarkUp()

	if st := r.Stats(Stats{}); st.LastError != "" || st.FailedRequests == 0 {
		t.Fatalf("after recovery: %+v", st)
	}
}

func TestDrainGivesUpWhenMainIsDown(t *testing.T) {
	f, c := newFakeMain(t)
	r := NewRemoteStore(c, 10, zap.NewNop().Sugar())
	f.down.Store(true)

	_, _ = r.PersistTorrents(context.Background(), []model.Torrent{torrentModel(1)})

	if err := r.Drain(context.Background()); err == nil {
		t.Fatal("drain claimed success")
	}

	if r.Stats(Stats{}).Buffered != 1 {
		t.Fatal("buffer lost")
	}
}

func TestNewClientChecksSettings(t *testing.T) {
	for _, c := range []struct{ url, tok string }{
		{"192.168.1.1:3333", TokenPrefix + "x"},
		{"http://main:3333", "abc"},
		{"ftp://main", TokenPrefix + "x"},
	} {
		if _, err := NewClient(c.url, c.tok); err == nil {
			t.Errorf("%q %q accepted", c.url, c.tok)
		}
	}

	if _, err := NewClient("http://100.64.1.2:3333/", TokenPrefix+"x"); err != nil {
		t.Fatal(err)
	}
}
