package metadataagents

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync/atomic"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/classifier/classification"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"go.uber.org/zap"
)

// fakeProvider answers like a Plex metadata provider for a fixed catalogue.
func fakeProvider(t *testing.T, catalogue map[string]plexMetadata, hits *atomic.Int64) *httptest.Server {
	t.Helper()

	return httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		hits.Add(1)
		w.Header().Set("Content-Type", "application/json")

		switch {
		case r.Method == http.MethodGet && r.URL.Path == "/":
			_, _ = w.Write([]byte(`{"MediaProvider":{"identifier":"tv.plex.agents.custom.fake","title":"Fake","Types":[{"type":1},{"type":2}]}}`))
		case r.Method == http.MethodPost && r.URL.Path == "/library/metadata/matches":
			var body struct {
				Title string `json:"title"`
			}
			_ = json.NewDecoder(r.Body).Decode(&body)

			var out plexContainer

			for _, m := range catalogue {
				if strings.Contains(strings.ToLower(m.Title), strings.ToLower(strings.Fields(body.Title)[0])) {
					out.MediaContainer.Metadata = append(out.MediaContainer.Metadata, m)
				}
			}

			_ = json.NewEncoder(w).Encode(out)
		case r.Method == http.MethodGet && strings.HasPrefix(r.URL.Path, "/library/metadata/"):
			key := strings.TrimPrefix(r.URL.Path, "/library/metadata/")
			m, ok := catalogue[key]
			if !ok {
				http.NotFound(w, r)
				return
			}

			var out plexContainer
			m.Summary = "details for " + m.Title
			m.Guids = []plexGUID{{ID: "imdb://tt0903747"}, {ID: "fake://x"}}
			m.Genre = []plexTag{{Tag: "Crime Drama"}}
			out.MediaContainer.Metadata = []plexMetadata{m}
			_ = json.NewEncoder(w).Encode(out)
		default:
			http.NotFound(w, r)
		}
	}))
}

func testChain(rows ...Row) *Chain {
	c := NewChain(Store{}, nil, nil, zap.NewNop().Sugar())
	c.loaded = true
	c.day = today()

	for _, r := range rows {
		c.agents = append(c.agents, &liveAgent{row: r, searcher: newPlexSearcher(r)})
	}

	return c
}

func TestPlexSearchAndOrder(t *testing.T) {
	var hitsA, hitsB atomic.Int64

	a := fakeProvider(t, map[string]plexMetadata{
		"show-1": {RatingKey: "show-1", Title: "Breaking Bad", Year: 2008, OriginallyAvailableAt: "2008-01-20"},
	}, &hitsA)
	defer a.Close()

	b := fakeProvider(t, map[string]plexMetadata{
		"show-9": {RatingKey: "show-9", Title: "Better Call Saul", Year: 2015},
		"show-1": {RatingKey: "show-1", Title: "Breaking Bad", Year: 2008},
	}, &hitsB)
	defer b.Close()

	chain := testChain(
		Row{ID: 1, Kind: KindPlex, Name: "A", URL: a.URL, Source: "a", ContentTypes: "tv_show", Enabled: true, RatePerSecond: 50},
		Row{ID: 2, Kind: KindPlex, Name: "B", URL: b.URL, Source: "b", ContentTypes: "tv_show", Enabled: true, RatePerSecond: 50},
	)
	ctx := context.Background()
	show := model.NewNullContentType(model.ContentTypeTvShow)

	c, err := chain.Search(ctx, NewQuery(show, "Breaking Bad", 0))
	if err != nil {
		t.Fatal(err)
	}

	if c.Source != "a" || c.ID != "show-1" || c.Type != model.ContentTypeTvShow || c.ReleaseYear != 2008 {
		t.Errorf("unexpected content %+v", c)
	}

	if !c.Overview.Valid || len(c.Collections) != 1 || len(c.Attributes) != 1 || c.Attributes[0].Source != "imdb" {
		t.Errorf("details not mapped: overview=%v collections=%v attributes=%v", c.Overview, c.Collections, c.Attributes)
	}

	if hitsB.Load() != 0 {
		t.Error("one and done: B must not be asked when A matched")
	}

	c, err = chain.Search(ctx, NewQuery(show, "Better Call Saul", 0))
	if err != nil || c.Source != "b" {
		t.Fatalf("B should answer what A does not: %+v %v", c, err)
	}

	if _, err := chain.Search(ctx, NewQuery(show, "Nothing Like It", 0)); !errors.Is(err, classification.ErrUnmatched) {
		t.Errorf("want unmatched, got %v", err)
	}

	// Movies are not asked of TV-only agents.
	before := hitsA.Load() + hitsB.Load()
	if _, err := chain.Search(ctx, NewQuery(model.NewNullContentType(model.ContentTypeMovie), "Breaking Bad", 0)); !errors.Is(err, classification.ErrUnmatched) {
		t.Errorf("want unmatched for movie, got %v", err)
	}

	if hitsA.Load()+hitsB.Load() != before {
		t.Error("agents were asked about a type they do not handle")
	}
}

func TestDailyCapWaits(t *testing.T) {
	var hitsA, hitsB atomic.Int64

	a := fakeProvider(t, map[string]plexMetadata{}, &hitsA)
	defer a.Close()

	b := fakeProvider(t, map[string]plexMetadata{"m-1": {RatingKey: "m-1", Title: "Heat", Year: 1995}}, &hitsB)
	defer b.Close()

	chain := testChain(
		Row{ID: 1, Kind: KindPlex, Name: "A", URL: a.URL, Source: "a", ContentTypes: "movie", Enabled: true, RatePerSecond: 50, DailyCap: 3},
		Row{ID: 2, Kind: KindPlex, Name: "B", URL: b.URL, Source: "b", ContentTypes: "movie", Enabled: true, RatePerSecond: 50},
	)
	ctx := context.Background()
	movie := model.NewNullContentType(model.ContentTypeMovie)

	// First lookup: A misses (1 request), B matches.
	if c, err := chain.Search(ctx, NewQuery(movie, "Heat", 1995)); err != nil || c.Source != "b" {
		t.Fatalf("first lookup: %+v %v", c, err)
	}

	// A has used 1 of 3; a lookup needs 2, so it may go once more.
	if _, err := chain.Search(ctx, NewQuery(movie, "Heat", 1995)); err != nil {
		t.Fatalf("second lookup: %v", err)
	}

	// A is at 2 of 3 now: it is passed over and B, below it, still answers.
	aBefore := hitsA.Load()

	if c, err := chain.Search(ctx, NewQuery(movie, "Heat", 1995)); err != nil || c.Source != "b" {
		t.Fatalf("B should answer while A is at its limit: %+v %v", c, err)
	}

	if hitsA.Load() != aBefore {
		t.Error("A was asked past its limit")
	}

	// When nobody else matches, the torrent waits for A's reset instead of
	// counting as a miss.
	_, err := chain.Search(ctx, NewQuery(movie, "Something Only A Knows", 0))
	if w, ok := AsWait(err); !ok || w.Agent != "A" || w.Until.IsZero() {
		t.Fatalf("want a wait for A, got %v", err)
	}

	st, _ := chain.Statuses(ctx)
	if st[0].WaitUntil == nil || st[0].Today.Requests != 2 || st[0].Today.Lookups != 2 {
		t.Errorf("status: %+v", st[0])
	}

	// Disabled agents are skipped entirely.
	chain.agents[0].row.Enabled = false
	if _, err := chain.Search(ctx, NewQuery(movie, "Heat", 1995)); err != nil {
		t.Errorf("with A disabled B should answer: %v", err)
	}
}

func TestReadManifest(t *testing.T) {
	var hits atomic.Int64

	s := fakeProvider(t, nil, &hits)
	defer s.Close()

	m, err := ReadManifest(context.Background(), s.URL, "")
	if err != nil {
		t.Fatal(err)
	}

	if m.Source != "fake" || m.Title != "Fake" || len(m.Types) != 2 {
		t.Errorf("manifest %+v", m)
	}

	bad := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		_, _ = w.Write([]byte("<html>not a provider</html>"))
	}))
	defer bad.Close()

	if _, err := ReadManifest(context.Background(), bad.URL, ""); !errors.Is(err, ErrBadResponse) {
		t.Errorf("want ErrBadResponse, got %v", err)
	}
}
