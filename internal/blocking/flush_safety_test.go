package blocking

import (
	"bytes"
	"context"
	"encoding/binary"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"github.com/jackc/pgx/v5/pgxpool"
)

func savedFilter(t *testing.T, pool *pgxpool.Pool) (oid uint32, size int64) {
	t.Helper()

	if err := pool.QueryRow(context.Background(),
		`SELECT b.oid, (SELECT coalesce(sum(length(data)), 0) FROM pg_largeobject l WHERE l.loid = b.oid)
		 FROM bloom_filters b WHERE key = $1`, blockedTorrentsBloomFilterKey).Scan(&oid, &size); err != nil {
		t.Fatal(err)
	}

	return oid, size
}

// replaceSaved points the blocklist at a new large object holding data.
func replaceSaved(t *testing.T, pool *pgxpool.Pool, data []byte) uint32 {
	t.Helper()

	var oid uint32
	if err := pool.QueryRow(context.Background(), `SELECT lo_from_bytea(0, $1)`, data).Scan(&oid); err != nil {
		t.Fatal(err)
	}

	if _, err := pool.Exec(context.Background(), `UPDATE bloom_filters SET oid = $1 WHERE key = $2`,
		oid, blockedTorrentsBloomFilterKey); err != nil {
		t.Fatal(err)
	}

	return oid
}

// mustNotPanicFlush blocks a hash with an immediate flush and returns its error;
// a panic fails the test.
func mustNotPanicFlush(t *testing.T, m *manager, id protocol.ID) (err error) {
	t.Helper()

	defer func() {
		if r := recover(); r != nil {
			t.Fatalf("flush panicked: %v", r)
		}
	}()

	return m.Block(context.Background(), []protocol.ID{id}, true)
}

func TestFlushRefusesAnIncompleteSavedFilter(t *testing.T) {
	pool := pgtest.New(t).Pool
	m := newManager(pool)

	if err := m.Block(context.Background(), []protocol.ID{idFor(9, 0, 1)}, true); err != nil {
		t.Fatal(err)
	}

	// Keep only the first 191 bytes of the saved filter: its header and a
	// sliver of its cells, as if the save or the read was cut off.
	fullOid, fullSize := savedFilter(t, pool)

	var head []byte
	if err := pool.QueryRow(context.Background(), `SELECT lo_get($1, 0, 191)`, fullOid).Scan(&head); err != nil {
		t.Fatal(err)
	}

	cutOid := replaceSaved(t, pool, head)

	if err := mustNotPanicFlush(t, m, idFor(9, 0, 2)); err == nil {
		t.Fatal("a flush over a cut-off saved filter must fail")
	}

	// Nothing was written over it.
	if oid, size := savedFilter(t, pool); oid != cutOid || size != 191 {
		t.Fatalf("saved filter changed: oid %d size %d (want %d, 191)", oid, size, cutOid)
	}

	if fullSize < 1_000_000 {
		t.Fatalf("a full filter is about 25 MB, got %d bytes", fullSize)
	}
}

// A filter whose header promises cells but whose cell data is empty loads
// without error and then panics on Add (index out of range [0] with length 0):
// the panic seen at shutdown. The flush must fail instead.
func TestFlushRefusesAFilterWithNoCells(t *testing.T) {
	pool := pgtest.New(t).Pool
	m := newManager(pool)

	if err := m.Block(context.Background(), []protocol.ID{idFor(9, 1, 1)}, true); err != nil {
		t.Fatal(err)
	}

	var b bytes.Buffer

	w := func(v any) {
		if err := binary.Write(&b, binary.BigEndian, v); err != nil {
			t.Fatal(err)
		}
	}
	// StableBloomFilter: m, p, k, max, indexBuffer length and entries...
	w(uint64(100))
	w(uint64(1))
	w(uint64(1))
	w(uint8(3))
	w(uint64(1))
	w(uint64(0))
	// ...then Buckets: bucketSize, max, count, data length 0.
	w(uint8(2))
	w(uint8(3))
	w(uint64(100))
	w(uint64(0))

	emptyOid := replaceSaved(t, pool, b.Bytes())

	if err := mustNotPanicFlush(t, m, idFor(9, 1, 2)); err == nil {
		t.Fatal("a flush over a filter with no cells must fail")
	}

	if oid, size := savedFilter(t, pool); oid != emptyOid || size != int64(b.Len()) {
		t.Fatalf("saved filter changed: oid %d size %d", oid, size)
	}
}
