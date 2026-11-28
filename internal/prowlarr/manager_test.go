package prowlarr

import (
	"context"
	"errors"
	"testing"
	"time"
)

func TestTestConnectionCodes(t *testing.T) {
	srv := fakeProwlarr(t, nil, nil)
	defer srv.Close()

	c, _ := newTestCrawler(t, newFakeStore(), Config{})
	ctx := context.Background()

	if r := c.TestConnection(ctx, srv.URL, "k"); !r.OK || r.Version != "3.0.1.5752" || r.URL != srv.URL {
		t.Errorf("ok case: %+v", r)
	}

	if r := c.TestConnection(ctx, "192.168.1.192:9696", "k"); r.ErrorCode != "invalid_url" {
		t.Errorf("missing scheme: %+v", r)
	}

	if r := c.TestConnection(ctx, "http://127.0.0.1:1", "k"); r.ErrorCode != "unreachable" {
		t.Errorf("unreachable: %+v", r)
	}

	if r := c.TestConnection(ctx, srv.URL, ""); r.ErrorCode != "unauthorized" {
		t.Errorf("no key and none stored: %+v", r)
	}
}

func TestSaveConnectionRules(t *testing.T) {
	srv := fakeProwlarr(t, nil, nil)
	defer srv.Close()

	ctx := context.Background()
	store := newFakeStore()
	c, _ := newTestCrawler(t, store, Config{})

	if _, err := c.SaveConnection(ctx, "http://127.0.0.1:1", "k"); err == nil {
		t.Fatal("a failing connection must not be saved")
	}

	if _, ok, _ := store.Connection(ctx); ok {
		t.Fatal("failing connection was stored")
	}

	if _, err := c.SaveConnection(ctx, srv.URL, "k"); err != nil {
		t.Fatal(err)
	}

	// Blank key on a later save keeps the stored key.
	if _, err := c.SaveConnection(ctx, srv.URL+"/", ""); err != nil {
		t.Fatal(err)
	}

	if got, _, _ := store.Connection(ctx); got.APIKey != "k" {
		t.Fatalf("stored key lost: %+v", got)
	}

	c.connFromEnv = true
	if _, err := c.SaveConnection(ctx, srv.URL, "k"); !errors.Is(err, ErrEnvLocked) {
		t.Fatalf("env-locked: %v", err)
	}
}

func TestSaveSelectionsRejectsUnusableIndexers(t *testing.T) {
	srv := fakeProwlarr(t, nil, nil)
	defer srv.Close()

	ctx := context.Background()
	store := newFakeStore()
	_ = store.SaveConnection(ctx, Connection{URL: srv.URL, APIKey: "k"})
	_ = store.SaveProbe(ctx, 15, "LimeTorrents", CompatNoHashes, "")

	c, _ := newTestCrawler(t, store, Config{})

	cases := map[string][]IndexerSelection{
		"disabled in Prowlarr": {{ID: 123, Enabled: true}},
		"no hashes":            {{ID: 15, Enabled: true}},
		"not in Prowlarr":      {{ID: 999, Enabled: true}},
	}

	for name, sel := range cases {
		if err := c.SaveSelections(ctx, sel); !errors.Is(err, ErrNotSelectable) {
			t.Errorf("%s: %v", name, err)
		}
	}

	// Deselecting an unusable indexer is always allowed; intervals are clamped; names come from Prowlarr.
	if err := c.SaveSelections(ctx, []IndexerSelection{
		{ID: 15, Enabled: false}, {ID: 20, Enabled: true, Interval: time.Minute},
	}); err != nil {
		t.Fatal(err)
	}

	states, _ := store.Indexers(ctx)
	for _, s := range states {
		if s.ID == 20 && (s.Interval != 15*time.Minute || s.Name != "The Pirate Bay" || !s.Enabled) {
			t.Fatalf("unexpected 20: %+v", s)
		}
	}
}

func TestImportYAML(t *testing.T) {
	srv := fakeProwlarr(t, nil, nil)
	defer srv.Close()

	ctx := context.Background()
	store := newFakeStore()
	cfg := Config{URL: srv.URL, APIKey: "yk", Indexers: []IndexerConfig{
		{ID: 20, Enabled: true, Categories: []int{2000}}, {ID: 74, Enabled: false},
	}}
	c, _ := newTestCrawler(t, store, cfg)

	if _, err := (&crawler{config: Config{}}).ImportYAML(ctx); !errors.Is(err, ErrNothingToImport) {
		t.Fatalf("nothing to import: %v", err)
	}

	n, err := c.ImportYAML(ctx)
	if err != nil || n != 2 {
		t.Fatalf("import: %d %v", n, err)
	}

	conn, ok, _ := store.Connection(ctx)
	if !ok || conn.URL != srv.URL || conn.APIKey != "yk" {
		t.Fatalf("connection not imported: %+v", conn)
	}

	eff, _ := c.effective(ctx)
	if eff.Origin != OriginDB || !eff.SelectionFromDB || len(eff.Crawl) != 1 || eff.Crawl[0].ID != 20 || eff.Crawl[0].Name != "The Pirate Bay" {
		t.Fatalf("after import: %+v", eff)
	}
}

func TestIndexersMergesLiveAndStored(t *testing.T) {
	srv := fakeProwlarr(t, nil, nil)
	defer srv.Close()

	ctx := context.Background()
	store := newFakeStore()
	_ = store.SaveConnection(ctx, Connection{URL: srv.URL, APIKey: "k"})
	_ = store.SaveSelections(ctx, []IndexerSelection{{ID: 20, Enabled: true, Interval: 30 * time.Minute, Categories: []int{2000}}})
	_ = store.SaveProbe(ctx, 20, "", CompatCompatible, "")

	c, _ := newTestCrawler(t, store, Config{})

	list, err := c.Indexers(ctx)
	if err != nil {
		t.Fatal(err)
	}

	found := map[int]IndexerView{}
	for _, v := range list {
		found[v.ID] = v
	}

	tpb := found[20]
	if !tpb.Selected || tpb.IntervalSecs != 1800 || tpb.Compat.Status != CompatCompatible || len(tpb.Categories) == 0 {
		t.Fatalf("20: %+v", tpb)
	}

	if found[123].Compat.Status != CompatDisabled {
		t.Fatalf("123 should show disabled without a test: %+v", found[123])
	}

	if found[74].Selected || found[74].Compat.Status != CompatUntested || found[74].SelectedCategories == nil {
		t.Fatalf("74: %+v", found[74])
	}
}

func TestIndexersRefreshStaleResults(t *testing.T) {
	srv := fakeProwlarr(t, nil, nil)
	defer srv.Close()

	ctx := context.Background()
	store := newFakeStore()
	_ = store.SaveConnection(ctx, Connection{URL: srv.URL, APIKey: "k"})
	// 74 was disabled when last seen but is enabled in Prowlarr now.
	_ = store.SaveProbe(ctx, 74, "", CompatDisabled, "Disabled in Prowlarr")
	// 15 was tested by an older version whose reason carried a hint.
	_ = store.SaveProbe(ctx, 15, "", CompatNoHashes, "None of 5 results had an info hash (private trackers usually hide it)")

	c, _ := newTestCrawler(t, store, Config{})

	list, err := c.Indexers(ctx)
	if err != nil {
		t.Fatal(err)
	}

	found := map[int]IndexerView{}
	for _, v := range list {
		found[v.ID] = v
	}

	if got := found[74].Compat; got.Status != CompatUntested || got.Reason != "" {
		t.Fatalf("re-enabled indexer should need a test: %+v", got)
	}

	if got := found[15].Compat; got.Status != CompatNoHashes || got.Reason != "None of 5 results had an info hash" {
		t.Fatalf("old reason not trimmed: %+v", got)
	}
}
