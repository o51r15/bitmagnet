package metadataagents

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/classifier/classification"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

func TestVolumeNumber(t *testing.T) {
	for in, want := range map[string]int{
		"That Time I Got Reincarnated as a Slime, Vol. 04": 4,
		"Slime Volume 11":                        11,
		"Cultivation Is a Game, Bk.1":            1,
		"Talisman, Book 3 - Other Worlds":        3,
		"Dune Part Two":                          0,
		"The Wheel of Time #2":                   2,
		"Project Hail Mary (2021)":               0,
		"The Scarlet Alchemist 01":               0, // a bare number is not enough
		"Partisans 1944":                         0,
		"Mistborn Tome 3 - Le Héros des siècles": 3,
	} {
		if got := volumeNumber(in); got != want {
			t.Errorf("%q: %d, want %d", in, got, want)
		}
	}
}

func TestABSMatchNumber(t *testing.T) {
	for _, c := range []struct {
		m    absMatch
		want int
	}{
		{absMatch{Title: "That Time I Got Reincarnated as a Slime, Vol. 11"}, 11},
		{absMatch{Title: "Other Worlds Than These", Series: []absSeries{{Series: "The Talisman", Sequence: "3"}}}, 3},
		{absMatch{Title: "Edgedancer", Series: []absSeries{{Series: "Stormlight", Sequence: 2.5}}}, 2},
		{absMatch{Title: "Project Hail Mary"}, 0},
	} {
		if got := c.m.number(); got != c.want {
			t.Errorf("%+v: %d, want %d", c.m, got, c.want)
		}
	}
}

// The live miss: "Slime Vol. 04" was matched to Vol. 11 because both titles
// reduce to the series name. The volume has to agree when both sides have one.
func TestABSSearchRespectsVolumes(t *testing.T) {
	var volumes []map[string]any

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		_ = json.NewEncoder(w).Encode(map[string]any{"matches": volumes})
	}))
	defer srv.Close()

	a := newABSSearcher(Row{URL: srv.URL, Source: "books", RatePerSecond: 50})
	ctx := context.Background()
	q := Query{ContentType: model.ContentTypeAudiobook, Kind: KindBook, Name: "That Time I Got Reincarnated as a Slime, Vol. 04"}

	vol := func(n string) map[string]any {
		return map[string]any{"title": "That Time I Got Reincarnated as a Slime, Vol. " + n, "asin": "B0" + n}
	}

	volumes = []map[string]any{vol("11"), vol("4")}

	c, err := a.search(ctx, q, nil)
	if err != nil || c.ID != "asin:B04" {
		t.Fatalf("got %q %v, want volume 4", c.ID, err)
	}

	volumes = []map[string]any{vol("11")}

	if _, err := a.search(ctx, q, nil); !errors.Is(err, classification.ErrUnmatched) {
		t.Fatalf("only volume 11 on offer: want unmatched, got %v", err)
	}

	// A candidate without a number still matches on its title.
	volumes = []map[string]any{{"title": "That Time I Got Reincarnated as a Slime", "asin": "B0X"}}

	if c, err := a.search(ctx, q, nil); err != nil || c.ID != "asin:B0X" {
		t.Fatalf("numberless candidate: %q %v", c.ID, err)
	}
}
