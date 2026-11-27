package prowlarr

import (
	"context"
	"errors"
	"reflect"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"gorm.io/gorm"
)

func newTestStore(t *testing.T) (Store, *pgtest.DB) {
	t.Helper()

	db := pgtest.New(t)

	return NewStore(lazy.New(func() (*gorm.DB, error) { return db.Gorm, nil })), db
}

func TestStoreConnectionRoundTrip(t *testing.T) {
	s, _ := newTestStore(t)
	ctx := context.Background()

	if _, ok, err := s.Connection(ctx); err != nil || ok {
		t.Fatalf("empty store: ok=%v err=%v", ok, err)
	}

	want := Connection{URL: "http://prowlarr:9696/prowlarr", APIKey: "k1"}
	if err := s.SaveConnection(ctx, want); err != nil {
		t.Fatal(err)
	}

	want.APIKey = "k2" // overwrite
	if err := s.SaveConnection(ctx, want); err != nil {
		t.Fatal(err)
	}

	got, ok, err := s.Connection(ctx)
	if err != nil || !ok || got != want {
		t.Fatalf("got %+v ok=%v err=%v", got, ok, err)
	}
}

func TestStoreSelectionsKeepHighWaterMark(t *testing.T) {
	s, db := newTestStore(t)
	ctx := context.Background()

	if err := db.Gorm.Exec(`INSERT INTO prowlarr_indexer_state (indexer_id, last_seen_publish_date)
		VALUES (20, '2026-11-01T00:00:00Z')`).Error; err != nil {
		t.Fatal(err)
	}

	sel := []IndexerSelection{
		{ID: 20, Name: "The Pirate Bay", Enabled: true, Interval: 30 * time.Minute, Categories: []int{2000, 5000}},
		{ID: 66, Name: "YTS", Enabled: false, Interval: time.Hour, Categories: nil},
	}
	if err := s.SaveSelections(ctx, sel); err != nil {
		t.Fatal(err)
	}

	got, err := s.Indexers(ctx)
	if err != nil || len(got) != 2 {
		t.Fatalf("indexers: %+v err=%v", got, err)
	}

	tpb := got[0]
	if tpb.ID != 20 || !tpb.Enabled || tpb.Interval != 30*time.Minute || !reflect.DeepEqual(tpb.Categories, []int{2000, 5000}) ||
		tpb.Name != "The Pirate Bay" || tpb.CompatStatus != CompatUntested {
		t.Fatalf("unexpected row: %+v", tpb)
	}

	if len(got[1].Categories) != 0 {
		t.Fatalf("empty categories should read back empty: %+v", got[1].Categories)
	}

	var mark string
	db.Gorm.Raw(`SELECT last_seen_publish_date::date::text FROM prowlarr_indexer_state WHERE indexer_id = 20`).Scan(&mark)

	if mark != "2026-11-01" {
		t.Fatalf("high-water mark changed: %s", mark)
	}
}

func TestStoreSaveSelectionsIsAtomic(t *testing.T) {
	s, _ := newTestStore(t)
	ctx := context.Background()

	// The second row's id overflows INTEGER; its failure must roll back the first.
	err := s.SaveSelections(ctx, []IndexerSelection{
		{ID: 1, Enabled: true, Interval: time.Hour},
		{ID: 1 << 40, Enabled: true, Interval: time.Hour},
	})
	if err == nil {
		t.Fatal("expected an error for an out-of-range id")
	}

	got, _ := s.Indexers(ctx)
	if len(got) != 0 {
		t.Fatalf("partial write survived: %+v", got)
	}
}

func TestStoreProbeAndCrawl(t *testing.T) {
	s, _ := newTestStore(t)
	ctx := context.Background()

	if err := s.SaveProbe(ctx, 105, "1337x", CompatCompatible, "25 of 25 results had hashes"); err != nil {
		t.Fatal(err)
	}

	if err := s.RecordCrawl(ctx, 105, 42, nil); err != nil {
		t.Fatal(err)
	}

	got, _ := s.Indexers(ctx)
	if len(got) != 1 || got[0].CompatStatus != CompatCompatible || got[0].TestedAt == nil ||
		got[0].LastImported == nil || *got[0].LastImported != 42 || got[0].LastError != nil || got[0].Name != "1337x" {
		t.Fatalf("unexpected: %+v", got)
	}

	if err := s.RecordCrawl(ctx, 105, 0, errors.New("search failed: 502")); err != nil {
		t.Fatal(err)
	}

	got, _ = s.Indexers(ctx)
	if got[0].LastError == nil || *got[0].LastError != "search failed: 502" || got[0].CompatStatus != CompatCompatible {
		t.Fatalf("crawl error not recorded or probe overwritten: %+v", got[0])
	}
}
