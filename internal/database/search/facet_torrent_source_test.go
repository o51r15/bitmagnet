package search

import (
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/database/query"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"gorm.io/gorm"
)

func sourceHash(b byte) protocol.ID {
	var id protocol.ID
	id[0] = b

	return id
}

func exec(t *testing.T, db *gorm.DB, sql string, args ...any) {
	t.Helper()

	if err := db.Exec(sql, args...).Error; err != nil {
		t.Fatalf("%s: %v", sql, err)
	}
}

func addTorrent(t *testing.T, db *gorm.DB, h protocol.ID) {
	t.Helper()
	exec(t, db, `INSERT INTO torrents (info_hash, name, size, private, created_at, updated_at) VALUES (?, 'test', 1, false, now(), now())`, h)
}

func addSource(t *testing.T, db *gorm.DB, source string, h protocol.ID) {
	t.Helper()
	exec(t, db, `INSERT INTO torrent_sources (key, name, created_at, updated_at) VALUES (?, ?, now(), now()) ON CONFLICT DO NOTHING`, source, source)
	exec(t, db, `INSERT INTO torrents_torrent_sources (source, info_hash, created_at, updated_at) VALUES (?, ?, now(), now())`, source, h)
}

func addContent(t *testing.T, db *gorm.DB, h protocol.ID, published string) {
	t.Helper()
	exec(t, db, `INSERT INTO torrent_contents (info_hash, content_type, published_at, created_at, updated_at) VALUES (?, 'movie', ?::timestamptz, now(), now())`, h, published)
}

func publishedOf(t *testing.T, db *gorm.DB, source string, h protocol.ID) string {
	t.Helper()

	var out []string
	if err := db.Raw(`SELECT to_char(published_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') FROM torrent_source_published WHERE source = ? AND info_hash = ?`, source, h).Scan(&out).Error; err != nil {
		t.Fatal(err)
	}

	if len(out) == 0 {
		return ""
	}

	return out[0]
}

func boundedCount(t *testing.T, db *gorm.DB, keys ...string) int64 {
	t.Helper()

	rc, err := publishedBounds(keys).Raw(query.DBContext(nil))
	if err != nil {
		t.Fatal(err)
	}

	var n int64
	if err := db.Table("torrent_contents").Where(rc.Query, rc.Args...).Count(&n).Error; err != nil {
		t.Fatal(err)
	}

	return n
}

func TestTorrentSourcePublished(t *testing.T) {
	db := pgtest.New(t).Gorm

	// An old import: source first, then content (the content trigger fills it)...
	addTorrent(t, db, sourceHash(1))
	addSource(t, db, "import-old", sourceHash(1))
	addContent(t, db, sourceHash(1), "2020-01-01")

	// ...and content first, then the source (the source trigger fills it).
	addTorrent(t, db, sourceHash(2))
	addContent(t, db, sourceHash(2), "2020-06-01")
	addSource(t, db, "import-old", sourceHash(2))

	// Newer DHT finds.
	for b := byte(3); b <= 5; b++ {
		addTorrent(t, db, sourceHash(b))
		addSource(t, db, "dht", sourceHash(b))
		addContent(t, db, sourceHash(b), "2026-11-01")
	}

	if got := publishedOf(t, db, "import-old", sourceHash(1)); got != "2020-01-01" {
		t.Errorf("content trigger: %q", got)
	}

	if got := publishedOf(t, db, "import-old", sourceHash(2)); got != "2020-06-01" {
		t.Errorf("source trigger: %q", got)
	}

	// The bound keeps the import's two torrents and skips the newer DHT ones.
	if n := boundedCount(t, db, "import-old"); n != 2 {
		t.Errorf("bounded to import-old: %d rows, want 2", n)
	}

	if n := boundedCount(t, db, "import-old", "dht"); n != 5 {
		t.Errorf("bounded to both: %d rows, want 5", n)
	}

	// A source with no dates yet leaves the search unbounded, never empty.
	if n := boundedCount(t, db, "import-old", "no-such-source"); n != 5 {
		t.Errorf("with an undated source: %d rows, want all 5", n)
	}

	// A later date (a source with an earlier date re-dates the torrent) follows.
	exec(t, db, `UPDATE torrent_contents SET published_at = '2019-03-01' WHERE info_hash = ?`, sourceHash(1))
	if got := publishedOf(t, db, "import-old", sourceHash(1)); got != "2019-03-01" {
		t.Errorf("update trigger: %q", got)
	}

	// A torrent gaining a second source is dated there too.
	addSource(t, db, "dht", sourceHash(2))
	if got := publishedOf(t, db, "dht", sourceHash(2)); got != "2020-06-01" {
		t.Errorf("second source: %q", got)
	}

	// Removing a source, or the torrent, drops its dates.
	exec(t, db, `DELETE FROM torrents_torrent_sources WHERE source = 'dht' AND info_hash = ?`, sourceHash(2))
	if got := publishedOf(t, db, "dht", sourceHash(2)); got != "" {
		t.Errorf("after removing the source: %q", got)
	}

	exec(t, db, `DELETE FROM torrents WHERE info_hash = ?`, sourceHash(1))
	if got := publishedOf(t, db, "import-old", sourceHash(1)); got != "" {
		t.Errorf("after deleting the torrent: %q", got)
	}
}
