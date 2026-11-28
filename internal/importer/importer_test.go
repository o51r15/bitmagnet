package importer

import (
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
)

func id(b byte) protocol.ID {
	var x protocol.ID
	x[0] = b
	return x
}

func TestDedupeItemsKeepsLastPerSourceAndHash(t *testing.T) {
	items := []Item{
		{Source: "import-a", InfoHash: id(1), Name: "first"},
		{Source: "import-a", InfoHash: id(2), Name: "other"},
		{Source: "import-a", InfoHash: id(1), Name: "last"},
		{Source: "dht", InfoHash: id(1), Name: "same hash, other source"},
	}

	got := dedupeItems(items)
	if len(got) != 3 {
		t.Fatalf("want 3 items, got %d: %+v", len(got), got)
	}

	// Order follows each kept item's position; the repeat keeps its last version.
	want := []string{"other", "last", "same hash, other source"}
	for i, w := range want {
		if got[i].Name != w {
			t.Errorf("item %d: want %q, got %q", i, w, got[i].Name)
		}
	}
}

func TestDedupeItemsNoRepeatsReturnsInput(t *testing.T) {
	items := []Item{{Source: "s", InfoHash: id(1)}, {Source: "s", InfoHash: id(2)}}
	if got := dedupeItems(items); &got[0] != &items[0] {
		t.Error("expected the same slice back when nothing repeats")
	}
}
