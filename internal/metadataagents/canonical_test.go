package metadataagents

import (
	"context"
	"encoding/json"
	"errors"
	"sync/atomic"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/tmdb"
	tmdb_mocks "github.com/bitmagnet-io/bitmagnet/internal/tmdb/mocks"
	"github.com/stretchr/testify/mock"
)

func findResponse(t *testing.T, raw string) tmdb.FindByIDResponse {
	t.Helper()

	var r tmdb.FindByIDResponse
	if err := json.Unmarshal([]byte(raw), &r); err != nil {
		t.Fatal(err)
	}

	return r
}

// A show found by another agent is filed under its TMDB entry when TMDB knows it.
func TestCanonicalUsesTheTMDBEntry(t *testing.T) {
	var hits atomic.Int64

	// fakeProvider's details carry imdb://tt0903747.
	p := fakeProvider(t, map[string]plexMetadata{
		"show-1": {RatingKey: "show-1", Title: "Breaking Bad", Year: 2008},
	}, &hits)
	defer p.Close()

	client := tmdb_mocks.NewClient(t)
	client.On("FindByID", mock.Anything, tmdb.FindByIDRequest{ExternalSource: "imdb_id", ExternalID: "tt0903747"}).
		Return(findResponse(t, `{"tv_results":[{"id":1396}]}`), nil).Once()
	client.On("TvDetails", mock.Anything, mock.MatchedBy(func(r tmdb.TvDetailsRequest) bool { return r.SeriesID == 1396 })).
		Return(tmdb.TvDetailsResponse{ID: 1396, Name: "Breaking Bad", FirstAirDate: "2008-01-20"}, nil).Once()

	chain := testChain(Row{ID: 1, Kind: KindPlex, Name: "TVmaze", URL: p.URL, Source: "tvmaze", ContentTypes: "tv_show", Enabled: true, RatePerSecond: 50})
	chain.tmdb = func() (tmdb.Client, error) { return client, nil }

	c, err := chain.Search(context.Background(), NewQuery(model.NewNullContentType(model.ContentTypeTvShow), "Breaking Bad", 0))
	if err != nil {
		t.Fatal(err)
	}

	if c.Source != model.SourceTmdb || c.ID != "1396" {
		t.Fatalf("want the TMDB entry, got %s:%s", c.Source, c.ID)
	}

	kept := false
	for _, a := range c.Attributes {
		if a.Source == "tvmaze" && a.Value == "show-1" {
			kept = true
		}
	}

	if !kept {
		t.Errorf("the finding agent's id should be kept: %+v", c.Attributes)
	}
}

// TMDB not knowing the title, failing, or being off never costs the match.
func TestCanonicalKeepsTheMatchOtherwise(t *testing.T) {
	var hits atomic.Int64

	p := fakeProvider(t, map[string]plexMetadata{
		"show-1": {RatingKey: "show-1", Title: "Breaking Bad", Year: 2008},
	}, &hits)
	defer p.Close()

	q := NewQuery(model.NewNullContentType(model.ContentTypeTvShow), "Breaking Bad", 0)

	cases := map[string]func(*tmdb_mocks.Client) (func() bool, bool){
		"unknown to TMDB": func(c *tmdb_mocks.Client) (func() bool, bool) {
			c.On("FindByID", mock.Anything, mock.Anything).Return(findResponse(t, `{"tv_results":[]}`), nil).Once()
			return nil, true
		},
		"TMDB down": func(c *tmdb_mocks.Client) (func() bool, bool) {
			c.On("FindByID", mock.Anything, mock.Anything).Return(tmdb.FindByIDResponse{}, errors.New("503")).Once()
			return nil, true
		},
		"TMDB off": func(*tmdb_mocks.Client) (func() bool, bool) {
			return func() bool { return false }, false
		},
	}

	for name, setup := range cases {
		client := tmdb_mocks.NewClient(t)
		on, _ := setup(client)

		chain := testChain(Row{ID: 1, Kind: KindPlex, Name: "TVmaze", URL: p.URL, Source: "tvmaze", ContentTypes: "tv_show", Enabled: true, RatePerSecond: 50})
		chain.tmdb = func() (tmdb.Client, error) { return client, nil }
		chain.tmdbOn = on

		c, err := chain.Search(context.Background(), q)
		if err != nil || c.Source != "tvmaze" || c.ID != "show-1" {
			t.Errorf("%s: the agent's own match should stand, got %s:%s %v", name, c.Source, c.ID, err)
		}
	}
}
