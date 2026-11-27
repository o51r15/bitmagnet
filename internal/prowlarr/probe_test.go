package prowlarr

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"strconv"
	"sync/atomic"
	"testing"
	"time"

	"go.uber.org/zap"
)

const h1 = "0123456789abcdef0123456789abcdef01234567"

// fakeProwlarr serves the fixture's indexer list and a canned search per indexer id.
func fakeProwlarr(t *testing.T, searches map[int]string, searchCount *atomic.Int32) *httptest.Server {
	t.Helper()

	fixture, err := os.ReadFile("testdata/indexers.json")
	if err != nil {
		t.Fatal(err)
	}

	return httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/api/v1/system/status":
			_, _ = w.Write([]byte(`{"version":"3.0.1.5752","urlBase":""}`))
		case "/api/v1/indexer":
			_, _ = w.Write(fixture)
		case "/api/v1/search":
			if searchCount != nil {
				searchCount.Add(1)
			}
			id, _ := strconv.Atoi(r.URL.Query().Get("indexerIds"))
			body, ok := searches[id]
			if !ok {
				w.WriteHeader(http.StatusBadGateway)
				return
			}
			_, _ = w.Write([]byte(body))
		default:
			http.NotFound(w, r)
		}
	}))
}

func TestProbeStatuses(t *testing.T) {
	srv := fakeProwlarr(t, map[int]string{
		1: `[]`,
		2: `[{"title":"a"},{"title":"b"}]`,
		3: `[{"title":"a","infoHash":"` + h1 + `"},{"title":"b"}]`,
		4: `[{"title":"a","infoHash":"` + h1 + `"}]`,
	}, nil)
	defer srv.Close()

	cl := newClient(srv.URL, "k")
	cases := map[int]CompatStatus{1: CompatInconclusive, 2: CompatNoHashes, 3: CompatCompatible, 4: CompatCompatible, 5: CompatError}

	for id, want := range cases {
		got, reason := probe(context.Background(), cl, Indexer{ID: id})
		if got != want {
			t.Errorf("indexer %d: %s (%s), want %s", id, got, reason, want)
		}
	}

	if _, reason := probe(context.Background(), cl, Indexer{ID: 3}); reason != "1 of 2 results had info hashes" {
		t.Errorf("partial reason: %q", reason)
	}
}

func TestClassifyStatic(t *testing.T) {
	d := newSelfDetector("", ":3333")
	d.probeTitle = nil
	ctx := context.Background()

	cases := []struct {
		idx  Indexer
		want CompatStatus
		srch bool
	}{
		{Indexer{Protocol: "usenet", Enable: true}, CompatUsenet, false},
		{Indexer{Protocol: "torrent", Enable: false}, CompatDisabled, false},
		{Indexer{Protocol: "torrent", Enable: true, DefinitionName: "bitmagnet"}, CompatSelf, false},
		{Indexer{Protocol: "torrent", Enable: true, Implementation: "Cardigann"}, CompatUntested, true},
	}

	for i, c := range cases {
		got, _, srch := classify(ctx, c.idx, d)
		if got != c.want || srch != c.srch {
			t.Errorf("case %d: %s/%v, want %s/%v", i, got, srch, c.want, c.srch)
		}
	}
}

func TestProberRecordsResultsAndSkipsStaticSearches(t *testing.T) {
	var searches atomic.Int32

	srv := fakeProwlarr(t, map[int]string{20: `[{"title":"a","infoHash":"` + h1 + `"}]`}, &searches)
	defer srv.Close()

	var list []Indexer

	body, _ := os.ReadFile("testdata/indexers.json")
	_ = json.Unmarshal(body, &list)

	store := newFakeStore()
	d := newSelfDetector("", ":3333")
	d.probeTitle = func(context.Context, string) string { return "bitmagnet" } // the Torznab entries are self

	p := newProber(store, d, zap.NewNop().Sugar())
	done := make(chan struct{})

	var targets []Indexer

	for _, i := range list {
		if i.ID == 20 || i.ID == 127 || i.ID == 123 {
			targets = append(targets, i)
		}
	}

	p.Start(context.Background(), newClient(srv.URL, "k"), targets, func() { close(done) })

	select {
	case <-done:
	case <-time.After(5 * time.Second):
		t.Fatal("prober did not finish")
	}

	if len(p.Testing()) != 0 {
		t.Fatalf("still testing: %v", p.Testing())
	}

	got := map[int]CompatStatus{}
	states, _ := store.Indexers(context.Background())

	for _, s := range states {
		got[s.ID] = s.CompatStatus
	}

	want := map[int]CompatStatus{20: CompatCompatible, 127: CompatSelf, 123: CompatDisabled}
	for id, w := range want {
		if got[id] != w {
			t.Errorf("indexer %d: %s, want %s", id, got[id], w)
		}
	}

	if searches.Load() != 1 {
		t.Errorf("searches = %d, want 1 (self/disabled need none)", searches.Load())
	}
}
