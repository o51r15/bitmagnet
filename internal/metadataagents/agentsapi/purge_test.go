package agentsapi

import (
	"context"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/metadataagents"
	"github.com/bitmagnet-io/bitmagnet/internal/metadatabacklog"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"gorm.io/gorm"
)

func h(b byte) protocol.ID {
	var id protocol.ID
	id[0], id[19] = b, b

	return id
}

func exec(t *testing.T, db *gorm.DB, sql string, args ...any) {
	t.Helper()

	if err := db.Exec(sql, args...).Error; err != nil {
		t.Fatalf("%s: %v", sql, err)
	}
}

func count(t *testing.T, db *gorm.DB, sql string, args ...any) int64 {
	t.Helper()

	var n int64
	if err := db.Raw(sql, args...).Scan(&n).Error; err != nil {
		t.Fatalf("%s: %v", sql, err)
	}

	return n
}

func TestPurgeKeepsTorrentsAndRequeues(t *testing.T) {
	db := pgtest.New(t).Gorm
	ldb := lazy.New(func() (*gorm.DB, error) { return db, nil })
	ctx := context.Background()

	store := metadataagents.Store{DB: ldb}

	row, err := store.Create(ctx, metadataagents.Row{
		Kind: metadataagents.KindPlex, Name: "Fake TVDB", URL: "http://x", Source: "faketvdb",
		ContentTypes: "tv_show", Enabled: true, RatePerSecond: 5,
	})
	if err != nil {
		t.Fatal(err)
	}

	if row.Position != 1 {
		t.Errorf("new agent should go below TMDB, got position %d", row.Position)
	}

	if _, err := store.Create(ctx, metadataagents.Row{Kind: metadataagents.KindPlex, Name: "Dup", URL: "http://y", Source: "faketvdb", ContentTypes: "tv_show"}); err == nil {
		t.Error("a second agent with the same source should be refused")
	}

	exec(t, db, `INSERT INTO content (type, source, id, title, created_at, updated_at) VALUES ('tv_show', 'faketvdb', 'show-1', 'Breaking Bad', now(), now())`)
	exec(t, db, `INSERT INTO content (type, source, id, title, created_at, updated_at) VALUES ('tv_show', 'tmdb', '1396', 'Breaking Bad', now(), now())`)
	exec(t, db, `INSERT INTO content_attributes (content_type, content_source, content_id, source, key, value, created_at, updated_at)
VALUES ('tv_show', 'faketvdb', 'show-1', 'imdb', 'id', 'tt0903747', now(), now())`)

	for _, b := range []byte{1, 2, 3, 4} {
		exec(t, db, `INSERT INTO torrents (info_hash, name, size, private, created_at, updated_at) VALUES (?, 'Breaking.Bad', 1, false, now(), now())`, h(b))
	}

	// 1, 2: matched by the agent. 3: matched by TMDB. 4: matched by the agent
	// and also has an unmatched row of the same type already.
	exec(t, db, `INSERT INTO torrent_contents (info_hash, content_type, content_source, content_id, created_at, updated_at) VALUES (?, 'tv_show', 'faketvdb', 'show-1', now(), now())`, h(1))
	exec(t, db, `INSERT INTO torrent_contents (info_hash, content_type, content_source, content_id, created_at, updated_at) VALUES (?, 'tv_show', 'faketvdb', 'show-1', now(), now())`, h(2))
	exec(t, db, `INSERT INTO torrent_contents (info_hash, content_type, content_source, content_id, created_at, updated_at) VALUES (?, 'tv_show', 'tmdb', '1396', now(), now())`, h(3))
	exec(t, db, `INSERT INTO torrent_contents (info_hash, content_type, content_source, content_id, created_at, updated_at) VALUES (?, 'tv_show', 'faketvdb', 'show-1', now(), now())`, h(4))
	exec(t, db, `INSERT INTO torrent_contents (info_hash, content_type, created_at, updated_at) VALUES (?, 'tv_show', now(), now())`, h(4))
	exec(t, db, `INSERT INTO torrent_hints (info_hash, content_type, content_source, content_id, created_at, updated_at) VALUES (?, 'tv_show', 'faketvdb', 'show-1', now(), now())`, h(1))

	counts, err := countPurge(ctx, db, "faketvdb")
	if err != nil || counts.Content != 1 || counts.Torrents != 3 {
		t.Fatalf("preview: %+v %v", counts, err)
	}

	var progress []int64

	backlog := metadatabacklog.Store{DB: ldb}
	if err := purge(ctx, db, backlog, "faketvdb", func(n int64) { progress = append(progress, n) }); err != nil {
		t.Fatal(err)
	}

	if len(progress) != 1 || progress[0] != 3 {
		t.Errorf("progress %v", progress)
	}

	checks := []struct {
		what string
		sql  string
		want int64
	}{
		{"torrents kept", `SELECT count(*) FROM torrents`, 4},
		{"no rows point at the agent", `SELECT count(*) FROM torrent_contents WHERE content_source = 'faketvdb'`, 0},
		{"one content row per torrent", `SELECT count(*) FROM torrent_contents`, 4},
		{"TMDB match untouched", `SELECT count(*) FROM torrent_contents WHERE content_source = 'tmdb'`, 1},
		{"agent content deleted", `SELECT count(*) FROM content WHERE source = 'faketvdb'`, 0},
		{"its attributes went with it", `SELECT count(*) FROM content_attributes WHERE content_source = 'faketvdb'`, 0},
		{"TMDB content kept", `SELECT count(*) FROM content WHERE source = 'tmdb'`, 1},
		{"hint cleared", `SELECT count(*) FROM torrent_hints WHERE content_source IS NOT NULL`, 0},
		{"unlinked torrents back in the backlog", `SELECT count(*) FROM metadata_backlog WHERE reason = 'recheck'`, 3},
		{"source key kept for the agent", `SELECT count(*) FROM metadata_sources WHERE key = 'faketvdb'`, 1},
	}
	for _, c := range checks {
		if got := count(t, db, c.sql); got != c.want {
			t.Errorf("%s: got %d, want %d", c.what, got, c.want)
		}
	}

	// Defer: an agent at its limit parks torrents until a time; a lookup round
	// that settles them before then must not count it as a failed attempt.
	until := time.Now().Add(6 * time.Hour)
	if err := backlog.Defer(ctx, []protocol.ID{h(1), h(3)}, until); err != nil {
		t.Fatal(err)
	}

	if _, err := backlog.Settle(ctx, []protocol.ID{h(1)}); err != nil {
		t.Fatal(err)
	}

	if got := count(t, db, `SELECT count(*) FROM metadata_backlog WHERE reason = 'agent_limit'`); got != 1 {
		t.Errorf("h(3) was not in the backlog and should be added as agent_limit, got %d", got)
	}

	if got := count(t, db, `SELECT attempts FROM metadata_backlog WHERE info_hash = ?`, h(1)); got != 0 {
		t.Errorf("deferred row should not gain an attempt, got %d", got)
	}

	if err := store.Delete(ctx, 1); err == nil {
		t.Error("TMDB must not be removable")
	}

	if err := store.Delete(ctx, row.ID); err != nil {
		t.Error(err)
	}
}
