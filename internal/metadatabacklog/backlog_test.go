package metadatabacklog

import (
	"context"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"gorm.io/gorm"
)

func TestRatePresets(t *testing.T) {
	cases := []struct {
		cfg    Config
		size   int
		every  time.Duration
		on     bool
		perDay int
	}{
		{Config{Speed: SpeedSlow}, 50, 5 * time.Minute, true, 14400},
		{Config{Speed: SpeedNormal}, 200, 5 * time.Minute, true, 57600},
		{Config{Speed: SpeedOff}, 0, 0, false, 0},
		{Config{Speed: SpeedSlow, Paused: true}, 0, 0, false, 0},
		{Config{Speed: SpeedCustom, BatchSize: 5000, Interval: time.Second}, 1000, 10 * time.Second, true, 8640000},
	}
	for _, c := range cases {
		size, every, on := c.cfg.Rate()
		if size != c.size || every != c.every || on != c.on || c.cfg.PerDay() != c.perDay {
			t.Errorf("%+v: got %d %v %v %d", c.cfg, size, every, on, c.cfg.PerDay())
		}
	}
}

func hash(b byte) protocol.ID {
	var h protocol.ID
	h[0], h[19] = b, b
	return h
}

// seed creates torrents with one content row each: matched or not, of a type.
func seed(t *testing.T, db *gorm.DB, rows []struct {
	h       protocol.ID
	typ     string
	matched bool
	source  string
}) {
	t.Helper()
	for _, r := range rows {
		mustExec(t, db, `INSERT INTO torrents (info_hash, name, size, private, created_at, updated_at) VALUES (?, 'test', 1, false, now(), now())`, r.h)
		mustExec(t, db, `INSERT INTO torrent_sources (key, name, created_at, updated_at) VALUES (?, ?, now(), now()) ON CONFLICT DO NOTHING`, r.source, r.source)
		mustExec(t, db, `INSERT INTO torrents_torrent_sources (source, info_hash, created_at, updated_at) VALUES (?, ?, now(), now())`, r.source, r.h)
		if r.matched {
			mustExec(t, db, `INSERT INTO content (type, source, id, title, created_at, updated_at) VALUES (?, 'tmdb', ?, 'Matched', now(), now()) ON CONFLICT DO NOTHING`, r.typ, "1")
			mustExec(t, db, `INSERT INTO torrent_contents (info_hash, content_type, content_source, content_id, created_at, updated_at) VALUES (?, ?, 'tmdb', '1', now(), now())`, r.h, r.typ)
		} else {
			mustExec(t, db, `INSERT INTO torrent_contents (info_hash, content_type, created_at, updated_at) VALUES (?, ?, now(), now())`, r.h, r.typ)
		}
	}
}

func mustExec(t *testing.T, db *gorm.DB, sql string, args ...any) {
	t.Helper()
	if err := db.Exec(sql, args...).Error; err != nil {
		t.Fatalf("%s: %v", sql, err)
	}
}

func TestStoreLifecycle(t *testing.T) {
	db := pgtest.New(t).Gorm
	s := Store{DB: lazy.New(func() (*gorm.DB, error) { return db, nil })}
	ctx := context.Background()

	type row = struct {
		h       protocol.ID
		typ     string
		matched bool
		source  string
	}
	seed(t, db, []row{
		{hash(1), "movie", false, "import-a"},
		{hash(2), "tv_show", false, "import-a"},
		{hash(3), "movie", true, "import-a"},  // already matched: never enters
		{hash(4), "music", false, "import-a"}, // no provider for music yet
		{hash(5), "movie", false, "dht"},      // not imported
	})

	n, err := s.EnqueueHashes(ctx, []protocol.ID{hash(1), hash(2), hash(3), hash(4)}, ReasonImport)
	if err != nil || n != 2 {
		t.Fatalf("enqueue: %d %v (want 2)", n, err)
	}

	if n, _ := s.EnqueueHashes(ctx, []protocol.ID{hash(1)}, ReasonImport); n != 0 {
		t.Fatalf("a torrent is held once, got %d new rows", n)
	}

	// Only the DHT torrent is not queued yet, and only when movies are asked for.
	both := []string{"movie", "tv_show"}
	if c, _ := s.CountNotQueued(ctx, both); c != 1 {
		t.Errorf("not queued (movies, TV) = %d, want 1", c)
	}
	if c, _ := s.CountNotQueued(ctx, []string{"tv_show"}); c != 0 {
		t.Errorf("not queued (TV) = %d, want 0", c)
	}
	if c, _ := s.CountNotQueued(ctx, nil); c != 0 {
		t.Errorf("not queued (no types) = %d, want 0", c)
	}

	due, err := s.Due(ctx, 10, []string{"movie", "tv_show"})
	if err != nil || len(due) != 2 {
		t.Fatalf("due: %v %v", due, err)
	}

	// Only the chosen types are taken.
	if onlyTV, _ := s.Due(ctx, 10, []string{"tv_show"}); len(onlyTV) != 1 || onlyTV[0] != hash(2) {
		t.Fatalf("TV only: %v", onlyTV)
	}

	if none, _ := s.Due(ctx, 10, nil); len(none) != 0 {
		t.Fatalf("no types chosen takes nothing: %v", none)
	}

	// hash(1) gets matched by the lookup; hash(2) does not.
	mustExec(t, db, `UPDATE torrent_contents SET content_source = 'tmdb', content_id = '1' WHERE info_hash = ?`, hash(1))

	matched, err := s.Settle(ctx, due)
	if err != nil || matched != 1 {
		t.Fatalf("settle: %d %v", matched, err)
	}

	c, _ := s.Counts(ctx, both)
	if c.Waiting != 1 || c.Due != 0 || c.NoMatch != 0 {
		t.Fatalf("after first settle: %+v (want 1 waiting, retry in 7 days)", c)
	}

	// Two more misses park it as no_match; a re-check brings it back.
	for i := 0; i < 2; i++ {
		mustExec(t, db, `UPDATE metadata_backlog SET next_attempt_at = now()`)
		if _, err := s.Settle(ctx, []protocol.ID{hash(2)}); err != nil {
			t.Fatal(err)
		}
	}

	if c, _ := s.Counts(ctx, both); c.NoMatch != 1 || c.Waiting != 0 {
		t.Fatalf("after three misses: %+v (want 1 no_match)", c)
	}

	// Retrying movies leaves the parked TV show alone.
	if n, _ := s.CountNoMatch(ctx, []string{"movie"}); n != 0 {
		t.Fatalf("no-match movies = %d, want 0", n)
	}
	if n, _ := s.RetryNoMatch(ctx, []string{"movie"}); n != 0 {
		t.Fatalf("retry movies moved %d, want 0", n)
	}
	if n, _ := s.CountNoMatch(ctx, []string{"tv_show"}); n != 1 {
		t.Fatalf("no-match TV = %d, want 1", n)
	}
	if n, err := s.RetryNoMatch(ctx, []string{"tv_show"}); err != nil || n != 1 {
		t.Fatalf("retry TV: %d %v (want 1)", n, err)
	}

	if n, err := s.QueueUnmatched(ctx, []string{"tv_show"}, ReasonBackfill); err != nil || n != 0 {
		t.Fatalf("queue TV: %d %v (want 0)", n, err)
	}
	if n, err := s.QueueUnmatched(ctx, both, ReasonBackfill); err != nil || n != 1 {
		t.Fatalf("queue movies and TV: %d %v (want hash(5))", n, err)
	}

	if c, _ := s.Counts(ctx, []string{"movie"}); c.Waiting != 1 {
		t.Fatalf("movie counts: %+v (want hash(5) waiting)", c)
	}

	// A deleted torrent leaves the backlog with it.
	mustExec(t, db, `DELETE FROM torrents WHERE info_hash = ?`, hash(5))
	if c, _ := s.Counts(ctx, both); c.Waiting != 1 {
		t.Fatalf("after delete: %+v (want 1 waiting)", c)
	}
}

// TestLiveWorkWaiting is in trickle_test.go.
