package metadataagents

import "testing"

func TestTrustedMatch(t *testing.T) {
	cases := []struct {
		query string
		top   plexMetadata
		want  bool
	}{
		{"GiveMePink 14 11 19 Camilla Cad XXX 1080p", plexMetadata{Title: "Give Me Pink Camilla Cad", Score: 100}, true},
		{"ATKHairy 16 04 18 Cora XXX 1080p", plexMetadata{Title: "ATK Hairy Cora - Masturbation", Score: 100}, true},
		{"NeighborAffair 18 02 07 Aidra Fox XXX 1080p", plexMetadata{Title: "Neighbor Affair Caucasian Aidra Fox Fucking In The Bedroom", Score: 100}, true},
		// only the site name is shared
		{"InterracialPOVs 20 06 05 Abella Danger XXX", plexMetadata{Title: "Interracial POVs Starlette Goes 3Holer with BBC", Score: 100}, false},
		// one shared first name is not enough
		{"Alisha Klass and Chloe Nicole Double Fist", plexMetadata{Title: "Seymore Butts Alisha Squirt", Score: 100}, false},
		// not confident
		{"GiveMePink 14 11 19 Camilla Cad", plexMetadata{Title: "Give Me Pink Camilla Cad", Score: 60}, false},
	}
	for _, c := range cases {
		_, ok := trustedMatch(c.query, []plexMetadata{c.top})
		if ok != c.want {
			t.Errorf("%q vs %q: got %v, want %v", c.query, c.top.Title, ok, c.want)
		}
	}
}
