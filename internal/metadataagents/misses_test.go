package metadataagents

import (
	"context"
	"errors"
	"net/http"
	"net/http/httptest"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/classifier/classification"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

func TestMissesAreRemembered(t *testing.T) {
	var failing atomic.Bool

	var hits atomic.Int64

	a := flakyProvider(t, &failing, &hits)
	defer a.Close()

	chain := testChain(Row{ID: 1, Kind: KindPlex, Name: "A", URL: a.URL, Source: "a", ContentTypes: "movie,tv_show", Enabled: true, RatePerSecond: 50})
	ctx := context.Background()
	show := model.NewNullContentType(model.ContentTypeTvShow)

	miss := func(q Query) {
		t.Helper()

		if _, err := chain.Search(ctx, q); !errors.Is(err, classification.ErrUnmatched) {
			t.Fatalf("want a miss, got %v", err)
		}
	}

	miss(NewQuery(show, "Some Obscure Show", 0))
	miss(NewQuery(show, "SOME OBSCURE SHOW", 0)) // same title once normalised (the parser has already turned dots into spaces)

	if hits.Load() != 1 || chain.MissesRemembered() != 1 {
		t.Fatalf("the second torrent of the same title should not ask again: hits=%d remembered=%d", hits.Load(), chain.MissesRemembered())
	}

	miss(NewQuery(show, "Some Obscure Show", 2019))
	if hits.Load() != 2 {
		t.Error("another year is another lookup")
	}

	miss(NewQuery(model.NewNullContentType(model.ContentTypeMovie), "Some Obscure Show", 0))
	if hits.Load() != 3 {
		t.Error("another content type is another lookup")
	}

	// A re-check asks again.
	ForgetMisses()
	miss(NewQuery(show, "Some Obscure Show", 0))

	if hits.Load() != 4 {
		t.Error("after ForgetMisses the agents must be asked again")
	}

	// A week later the memory has expired.
	now := withClock(t, time.Now().Add(missTTL+time.Hour))
	_ = now

	miss(NewQuery(show, "Some Obscure Show", 0))

	if hits.Load() != 5 {
		t.Error("a remembered miss must expire")
	}
}

func TestFailuresAreNotRemembered(t *testing.T) {
	var failing atomic.Bool
	failing.Store(true)

	var hits atomic.Int64

	a := flakyProvider(t, &failing, &hits)
	defer a.Close()

	chain := testChain(Row{ID: 1, Kind: KindPlex, Name: "A", URL: a.URL, Source: "a", ContentTypes: "movie", Enabled: true, RatePerSecond: 50})
	q := NewQuery(model.NewNullContentType(model.ContentTypeMovie), "Heat", 1995)

	for range 2 {
		if _, ok := AsWait(func() error { _, err := chain.Search(context.Background(), q); return err }()); !ok {
			t.Fatal("want a wait while the agent fails")
		}
	}

	if hits.Load() != 2 || chain.MissesRemembered() != 0 {
		t.Errorf("an error is not a miss and must not be remembered: hits=%d", hits.Load())
	}
}

func TestIdenticalLookupsShareOneRequest(t *testing.T) {
	var hits atomic.Int64

	slow := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		hits.Add(1)
		time.Sleep(200 * time.Millisecond)
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`{"MediaContainer":{"Metadata":[]}}`))
	}))
	defer slow.Close()

	chain := testChain(Row{ID: 1, Kind: KindPlex, Name: "A", URL: slow.URL, Source: "a", ContentTypes: "tv_show", Enabled: true, RatePerSecond: 50})
	q := NewQuery(model.NewNullContentType(model.ContentTypeTvShow), "Law and Order SVU", 0)

	var wg sync.WaitGroup

	for range 20 {
		wg.Add(1)

		go func() {
			defer wg.Done()

			_, _ = chain.Search(context.Background(), q)
		}()
	}

	wg.Wait()

	if hits.Load() != 1 {
		t.Errorf("20 torrents of one show at once should make one request, made %d", hits.Load())
	}
}

func TestLookupKeyForBooks(t *testing.T) {
	book := model.NewNullContentType(model.ContentTypeEbook)
	a := NewQuery(book, "", 0)
	a.Name = "Andy Weir - Project Hail Mary (2021) [EPUB]"
	b := NewQuery(book, "", 0)
	b.Name = "Andy Weir - Project Hail Mary.epub"
	c := NewQuery(book, "", 0)
	c.Name = "Andy Weir - The Martian [EPUB]"

	if lookupKey(a) != lookupKey(b) {
		t.Errorf("two releases of one book should share a key: %q %q", lookupKey(a), lookupKey(b))
	}

	if lookupKey(a) == lookupKey(c) {
		t.Error("two books must not share a key")
	}
}
