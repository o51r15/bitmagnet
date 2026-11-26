package ingeststatus

import (
	"context"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"gorm.io/gorm"
)

func exec(t *testing.T, db *gorm.DB, sql string, args ...interface{}) {
	t.Helper()

	if err := db.Exec(sql, args...).Error; err != nil {
		t.Fatalf("%s: %v", sql, err)
	}
}

func TestQueryReportsNewestLinkAndDailyCountPerSource(t *testing.T) {
	db := pgtest.New(t).Gorm
	now := time.Now()

	exec(t, db, `INSERT INTO torrent_sources (key, name, created_at, updated_at)
		VALUES ('prowlarr-20', 'TPB', now(), now()), ('idle', 'Idle source', now(), now())
		ON CONFLICT (key) DO NOTHING`)

	add := func(hashHex, source string, created time.Time) {
		exec(t, db, `INSERT INTO torrents (info_hash, name, size, private, created_at, updated_at)
			VALUES (decode(?, 'hex'), 'x', 1, false, now(), now()) ON CONFLICT DO NOTHING`, hashHex)
		exec(t, db, `INSERT INTO torrents_torrent_sources (source, info_hash, created_at, updated_at)
			VALUES (?, decode(?, 'hex'), ?, ?)`, source, hashHex, created, now)
	}

	newest := now.Add(-40 * time.Second).Truncate(time.Microsecond)
	add("0000000000000000000000000000000000000001", "dht", now.Add(-48*time.Hour))
	add("0000000000000000000000000000000000000002", "dht", now.Add(-2*time.Hour))
	add("0000000000000000000000000000000000000003", "dht", newest)
	add("0000000000000000000000000000000000000004", "prowlarr-20", now.Add(-30*time.Hour))
	add("0000000000000000000000000000000000000005", "idle", now.Add(-10*24*time.Hour)) // outside Window

	res, err := Query(context.Background(), db)
	if err != nil {
		t.Fatal(err)
	}

	got := map[string]SourceStatus{}
	for _, s := range res {
		got[s.Source] = s
	}

	dht := got["dht"]
	if dht.LastAddedAt == nil || !dht.LastAddedAt.Equal(newest) || dht.Added24h != 2 || dht.Added7d != 3 {
		t.Errorf("dht: got %+v (last %v), want last=%v added24h=2 added7d=3", dht, dht.LastAddedAt, newest)
	}

	if p := got["prowlarr-20"]; p.LastAddedAt == nil || p.Added24h != 0 || p.Added7d != 1 || p.Name != "TPB" {
		t.Errorf("prowlarr-20: got %+v", p)
	}

	if idle, ok := got["idle"]; !ok || idle.LastAddedAt != nil || idle.Added24h != 0 || idle.Added7d != 0 {
		t.Errorf("idle source (only activity 10 days ago) should be listed with nothing in the window, got %+v (present=%v)", idle, ok)
	}

	if res[0].Source != "dht" {
		t.Errorf("most recently active source should come first, got %s", res[0].Source)
	}
}

func TestCacheServesWithinTTL(t *testing.T) {
	db := pgtest.New(t).Gorm
	calls := 0

	c := NewCache(time.Minute, func() (*gorm.DB, error) { calls++; return db, nil })

	for i := 0; i < 3; i++ {
		if _, err := c.Get(context.Background()); err != nil {
			t.Fatal(err)
		}
	}

	if calls != 1 {
		t.Fatalf("expected one DB query within TTL, got %d", calls)
	}
}
