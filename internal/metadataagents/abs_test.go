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
)

func TestBookGuesses(t *testing.T) {
	cases := map[string]BookGuess{
		"Andy Weir - Project Hail Mary (2021) [EPUB]":                      {Title: "Project Hail Mary", Author: "Andy Weir"},
		"The Perfect Son by Freida McFadden EPUB":                          {Title: "The Perfect Son", Author: "Freida McFadden"},
		"Kylie Lee Baker - The Scarlet Alchemist 01 - The Scarlet Alc.m4b": {Title: "The Scarlet Alc", Author: "Kylie Lee Baker"},
		"Kalzara - Cultivation Is a Game, Bk.1":                            {Title: "Cultivation Is a Game", Author: "Kalzara", Number: 1},
		"Brisingr.m4b":                                                     {Title: "Brisingr"},
		"Ladyfish (Unabridged).m4b":                                        {Title: "Ladyfish"},
		// A trailing format word is not the title.
		"Stephen King - Joyland - Epub":         {Title: "Joyland", Author: "Stephen King"},
		"Macbeth - William Shakespeare - Ebook": {Title: "William Shakespeare", Author: "Macbeth"},
	}
	for in, want := range cases {
		got := BookGuesses(in)
		if len(got) == 0 || got[0] != want {
			t.Errorf("%q: got %+v, want first %+v", in, got, want)
		}
	}

	// "Title - Author" is the second reading
	g := BookGuesses("Wild Reverence - Rebecca Ross")
	if len(g) != 2 || g[1].Title != "Wild Reverence" || g[1].Author != "Rebecca Ross" {
		t.Errorf("swapped reading: %+v", g)
	}

	if !AuthorAgrees("Andy Weir", "Weir, Andy") || AuthorAgrees("Andy Weir", "Stephen King") || !AuthorAgrees("", "x") {
		t.Error("AuthorAgrees")
	}
}

func TestABSSearcher(t *testing.T) {
	var hits atomic.Int64

	var lastAuth atomic.Value

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		hits.Add(1)
		lastAuth.Store(r.Header.Get("Authorization"))

		q, author := r.URL.Query().Get("query"), r.URL.Query().Get("author")

		var out struct {
			Matches []map[string]any `json:"matches"`
		}

		out.Matches = []map[string]any{}

		switch {
		case strings.EqualFold(q, "Project Hail Mary"):
			out.Matches = append(out.Matches,
				map[string]any{"title": "Project Hail Mary", "author": "Someone Else", "isbn": "111"},
				map[string]any{
					"title": "Project Hail Mary", "subtitle": "A Novel", "author": "Andy Weir", "isbn": "9780593135204",
					"publishedYear": "2021-05-04", "genres": []string{"Science Fiction"}, "narrator": "Ray Porter",
					"series": []map[string]any{{"series": "Standalone", "sequence": 1}}, "description": "A lone astronaut.",
				})
		case strings.EqualFold(q, "Rebecca Ross") && author == "Wild Reverence":
			// wrong way round: nothing
		case strings.EqualFold(q, "Wild Reverence"):
			out.Matches = append(out.Matches, map[string]any{"title": "Wild Reverence", "author": "Rebecca Ross", "bookId": 42})
		}

		_ = json.NewEncoder(w).Encode(out)
	}))
	defer srv.Close()

	a := newABSSearcher(Row{URL: srv.URL, Token: "abs", Source: "books", RatePerSecond: 50})
	ctx := context.Background()

	c, err := a.search(ctx, Query{ContentType: model.ContentTypeAudiobook, Kind: KindBook, Name: "Andy Weir - Project Hail Mary (2021) [m4b]"}, nil)
	if err != nil {
		t.Fatal(err)
	}

	if c.ID != "isbn:9780593135204" || c.Type != model.ContentTypeAudiobook || c.ReleaseYear != 2021 || c.Source != "books" ||
		len(c.Collections) != 1 || !c.Overview.Valid {
		t.Errorf("content: %+v", c)
	}

	attrs := map[string]string{}
	for _, at := range c.Attributes {
		attrs[at.Key] = at.Value
	}

	if attrs["author"] != "Andy Weir" || attrs["narrator"] != "Ray Porter" || attrs["series"] != "Standalone #1" {
		t.Errorf("attributes: %+v", attrs)
	}

	if lastAuth.Load() != "abs" {
		t.Error("Authorization header not sent")
	}

	before := hits.Load()

	c, err = a.search(ctx, Query{ContentType: model.ContentTypeEbook, Kind: KindBook, Name: "Wild Reverence - Rebecca Ross.epub"}, nil)
	if err != nil || c.ID != "id:42" || hits.Load()-before != 2 {
		t.Errorf("second reading: %+v %v (requests %d)", c, err, hits.Load()-before)
	}

	if _, err := a.search(ctx, Query{ContentType: model.ContentTypeEbook, Kind: KindBook, Name: "Unknown Thing.pdf"}, nil); !errors.Is(err, classification.ErrUnmatched) {
		t.Errorf("want unmatched, got %v", err)
	}

	m, err := ProbeABS(ctx, srv.URL+"/goodreads", "abs")
	if err != nil || m.Source != "goodreads" || len(m.Types) != 2 {
		t.Errorf("probe: %+v %v", m, err)
	}

	bad := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) { _, _ = w.Write([]byte("<html>")) }))
	defer bad.Close()

	if _, err := ProbeABS(ctx, bad.URL, ""); !errors.Is(err, ErrBadResponse) {
		t.Errorf("bad probe: %v", err)
	}

	missing := httptest.NewServer(http.NotFoundHandler())
	defer missing.Close()

	if _, err := ProbeABS(ctx, missing.URL, ""); !errors.Is(err, ErrBadResponse) {
		t.Errorf("404 probe: %v", err)
	}
}
