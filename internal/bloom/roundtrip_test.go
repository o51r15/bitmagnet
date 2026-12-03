package bloom

import (
	"bytes"
	"testing"
)

// The blocklist is saved with WriteTo and loaded with ReadFrom (a Postgres
// large object); a loaded filter must accept new hashes.
func TestStableBloomFilterRoundTrip(t *testing.T) {
	saved := NewDefaultStableBloomFilter()
	saved.Add([]byte("first"))

	var buf bytes.Buffer
	if _, err := saved.WriteTo(&buf); err != nil {
		t.Fatal(err)
	}

	loaded := NewDefaultStableBloomFilter()
	if _, err := loaded.ReadFrom(&buf); err != nil {
		t.Fatal(err)
	}

	if loaded.Cells() != saved.Cells() {
		t.Fatalf("cells: loaded %d, saved %d", loaded.Cells(), saved.Cells())
	}

	loaded.Add([]byte("second"))

	if !loaded.Test([]byte("first")) || !loaded.Test([]byte("second")) {
		t.Fatal("loaded filter lost a hash")
	}
}
