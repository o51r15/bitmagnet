package prowlarr

import (
	"context"
	"sort"
	"sync"
	"testing"
	"time"
)

// fakeStore is an in-memory Store for unit tests.
type fakeStore struct {
	mu       sync.Mutex
	conn     *Connection
	managed  bool
	indexers map[int]IndexerState
	crawls   map[int]int
	selfIDs  []int
	pending  map[int]bool
}

func (f *fakeStore) PendingEnable(context.Context) ([]int, error) {
	f.mu.Lock()
	defer f.mu.Unlock()

	var out []int
	for id := range f.pending {
		out = append(out, id)
	}

	return out, nil
}

func (f *fakeStore) SetPendingEnable(_ context.Context, id int, pending bool) error {
	f.mu.Lock()
	defer f.mu.Unlock()

	if f.pending == nil {
		f.pending = map[int]bool{}
	}

	if pending {
		f.pending[id] = true
	} else {
		delete(f.pending, id)
	}

	return nil
}

func (f *fakeStore) SelfIndexerIDs(context.Context) ([]int, error) {
	f.mu.Lock()
	defer f.mu.Unlock()

	return append([]int(nil), f.selfIDs...), nil
}

func (f *fakeStore) AddSelfIndexerID(_ context.Context, id int) error {
	f.mu.Lock()
	defer f.mu.Unlock()
	f.selfIDs = append(f.selfIDs, id)

	return nil
}

func newFakeStore() *fakeStore {
	return &fakeStore{indexers: map[int]IndexerState{}, crawls: map[int]int{}}
}

func (f *fakeStore) Connection(context.Context) (Connection, bool, error) {
	f.mu.Lock()
	defer f.mu.Unlock()

	if f.conn == nil {
		return Connection{}, false, nil
	}

	return *f.conn, true, nil
}

func (f *fakeStore) SaveConnection(_ context.Context, c Connection) error {
	f.mu.Lock()
	defer f.mu.Unlock()

	f.conn = &c

	return nil
}

func (f *fakeStore) Indexers(context.Context) ([]IndexerState, error) {
	f.mu.Lock()
	defer f.mu.Unlock()

	out := make([]IndexerState, 0, len(f.indexers))
	for _, s := range f.indexers {
		out = append(out, s)
	}

	sort.Slice(out, func(i, j int) bool { return out[i].ID < out[j].ID })

	return out, nil
}

func (f *fakeStore) SelectionManaged(context.Context) (bool, error) {
	f.mu.Lock()
	defer f.mu.Unlock()

	return f.managed, nil
}

func (f *fakeStore) SaveSelections(_ context.Context, sel []IndexerSelection) error {
	f.mu.Lock()
	defer f.mu.Unlock()

	f.managed = true

	for _, x := range sel {
		s, ok := f.indexers[x.ID]
		if !ok {
			s = IndexerState{ID: x.ID, CompatStatus: CompatUntested}
		}

		if x.Name != "" {
			s.Name = x.Name
		}

		s.Enabled, s.Interval, s.Categories = x.Enabled, x.Interval, x.Categories
		f.indexers[x.ID] = s
	}

	return nil
}

func (f *fakeStore) SaveProbe(_ context.Context, id int, name string, status CompatStatus, reason string) error {
	f.mu.Lock()
	defer f.mu.Unlock()

	s, ok := f.indexers[id]
	if !ok {
		s = IndexerState{ID: id, Interval: time.Hour}
	}

	if name != "" {
		s.Name = name
	}

	now := time.Now()
	s.CompatStatus, s.CompatReason, s.TestedAt = status, reason, &now
	f.indexers[id] = s

	return nil
}

func (f *fakeStore) RecordCrawl(_ context.Context, id int, imported int, _ error) error {
	f.mu.Lock()
	defer f.mu.Unlock()

	f.crawls[id]++

	return nil
}

func TestResolveEffectiveOrigins(t *testing.T) {
	ctx := context.Background()
	yaml := Config{URL: "http://yaml:9696", APIKey: "yk", Indexers: []IndexerConfig{
		{ID: 20, Enabled: true}, {ID: 66, Enabled: false}, {ID: 105, Enabled: true, Interval: 5 * time.Minute},
	}}

	t.Run("none", func(t *testing.T) {
		eff, err := resolveEffective(ctx, newFakeStore(), Config{}, false)
		if err != nil || eff.Origin != OriginNone || len(eff.Crawl) != 0 {
			t.Fatalf("%+v %v", eff, err)
		}
	})

	t.Run("yaml crawls its enabled list, intervals defaulted and clamped", func(t *testing.T) {
		eff, _ := resolveEffective(ctx, newFakeStore(), yaml, false)
		if eff.Origin != OriginYAML || eff.SelectionFromDB || len(eff.Crawl) != 2 {
			t.Fatalf("%+v", eff)
		}

		if eff.Crawl[0].Interval != time.Hour || eff.Crawl[1].Interval != 15*time.Minute {
			t.Fatalf("intervals: %+v", eff.Crawl)
		}
	})

	t.Run("db connection wins over yaml and selection comes from db", func(t *testing.T) {
		s := newFakeStore()
		_ = s.SaveConnection(ctx, Connection{URL: "http://db:9696", APIKey: "dk"})
		_ = s.SaveSelections(ctx, []IndexerSelection{{ID: 74, Enabled: true, Interval: time.Hour}})

		eff, _ := resolveEffective(ctx, s, yaml, false)
		if eff.Origin != OriginDB || eff.Connection.URL != "http://db:9696" || len(eff.Crawl) != 1 || eff.Crawl[0].ID != 74 {
			t.Fatalf("%+v", eff)
		}
	})

	t.Run("env wins over db", func(t *testing.T) {
		s := newFakeStore()
		_ = s.SaveConnection(ctx, Connection{URL: "http://db:9696", APIKey: "dk"})

		eff, _ := resolveEffective(ctx, s, yaml, true)
		if eff.Origin != OriginEnv || eff.Connection.URL != "http://yaml:9696" {
			t.Fatalf("%+v", eff)
		}
	})

	t.Run("env keeps crawling the yaml list until the selection is saved", func(t *testing.T) {
		s := newFakeStore()

		eff, _ := resolveEffective(ctx, s, yaml, true)
		if eff.SelectionFromDB || len(eff.Crawl) != 2 {
			t.Fatalf("before save: %+v", eff)
		}

		_ = s.SaveSelections(ctx, []IndexerSelection{{ID: 20, Enabled: false}})

		eff, _ = resolveEffective(ctx, s, yaml, true)
		if !eff.SelectionFromDB || len(eff.Crawl) != 0 {
			t.Fatalf("after save: %+v", eff)
		}
	})

	t.Run("incompatible indexers are never crawled", func(t *testing.T) {
		s := newFakeStore()
		_ = s.SaveConnection(ctx, Connection{URL: "http://db:9696", APIKey: "dk"})
		_ = s.SaveSelections(ctx, []IndexerSelection{{ID: 1, Enabled: true}, {ID: 2, Enabled: true}, {ID: 3, Enabled: true}})
		_ = s.SaveProbe(ctx, 1, "", CompatNoHashes, "")
		_ = s.SaveProbe(ctx, 2, "", CompatSelf, "")
		_ = s.SaveProbe(ctx, 3, "", CompatInconclusive, "")

		eff, _ := resolveEffective(ctx, s, Config{}, false)
		if len(eff.Crawl) != 1 || eff.Crawl[0].ID != 3 {
			t.Fatalf("%+v", eff.Crawl)
		}
	})
}
