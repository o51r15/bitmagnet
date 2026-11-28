package dhtcrawler

import (
	"context"
	"errors"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/blocking"
	"github.com/bitmagnet-io/bitmagnet/internal/database/dao"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/bitmagnet-io/bitmagnet/internal/storageguard"
	"go.uber.org/zap"
)

var errNoDB = errors.New("database must not be touched")

func noDB() lazy.Lazy[*dao.Query] {
	return lazy.New(func() (*dao.Query, error) { return nil, errNoDB })
}

func noBlocking() lazy.Lazy[blocking.Manager] {
	return lazy.New(func() (blocking.Manager, error) { return nil, errNoDB })
}

// With the storage limit exceeded, batches are dropped before any database
// access (the dao refuses to load here).
func TestDirectStoreSkipsBatchesWhenStorageLimitExceeded(t *testing.T) {
	guard := storageguard.New(storageguard.Config{MaxDatabaseSize: "1B"},
		func(context.Context) (uint64, error) { return 10, nil }, zap.NewNop().Sugar())

	deadline := time.Now().Add(2 * time.Second)
	for !guard.Exceeded() {
		if time.Now().After(deadline) {
			t.Fatal("guard never reported exceeded")
		}

		time.Sleep(5 * time.Millisecond)
	}

	s := newDirectStore(NewDefaultConfig(), noDB(), noBlocking(), guard, zap.NewNop().Sugar())
	defer s.cancel()

	res, err := s.PersistTorrents(context.Background(), make([]model.Torrent, 3))
	if err != nil {
		t.Fatal(err)
	}

	if res.SkippedStorageLimit != 3 || res.Persisted != 0 {
		t.Fatalf("got %+v, want 3 skipped", res)
	}
}

func TestDirectStoreTriageRules(t *testing.T) {
	cfg := NewDefaultConfig()
	s := newDirectStore(cfg, noDB(), noBlocking(), nil, zap.NewNop().Sugar())
	defer s.cancel()

	h := func(b byte) protocol.ID { return protocol.ID{b} }
	fresh := time.Now()
	stale := time.Now().Add(-cfg.RescrapeThreshold - time.Hour)
	n := model.NewNullUint

	found := map[protocol.ID]triageResult{
		h(2): {FilesStatus: model.FilesStatusNoInfo},
		h(3): {FilesStatus: model.FilesStatusMulti},
		h(4): {FilesStatus: model.FilesStatusOverThreshold, FilesCount: n(cfg.SaveFilesThreshold)},
		h(5): {FilesStatus: model.FilesStatusSingle},
		h(6): {FilesStatus: model.FilesStatusSingle, Seeders: n(1), Leechers: n(1), UpdatedAt: stale},
		h(7): {FilesStatus: model.FilesStatusSingle, Seeders: n(1), Leechers: n(1), UpdatedAt: fresh},
		h(8): {FilesStatus: model.FilesStatusMulti, FilesCount: n(3), Seeders: n(1), Leechers: n(1), UpdatedAt: fresh},
	}

	want := map[protocol.ID]TriageAction{
		h(1): TriageGetPeers, // unknown
		h(2): TriageGetPeers, // no file info
		h(3): TriageGetPeers, // multi without a count
		h(4): TriageGetPeers, // over an old, lower threshold
		h(5): TriageScrape,   // no seeders/leechers
		h(6): TriageScrape,   // stale counts
		h(7): TriageSkip,
		h(8): TriageSkip,
	}

	for hash, w := range want {
		if got := s.triageOne(found, hash); got != w {
			t.Errorf("hash %d: got %s, want %s", hash[0], got, w)
		}
	}
}

func TestDirectStoreClassifyJobsBatchesAndBackpressure(t *testing.T) {
	cfg := NewDefaultConfig()
	cfg.MaxQueueDepth = 10
	s := newDirectStore(cfg, noDB(), noBlocking(), nil, zap.NewNop().Sugar())
	defer s.cancel()

	hashes := make([]protocol.ID, classifyBatchSize*2+1)
	if got := len(s.classifyJobs(hashes)); got != 3 {
		t.Fatalf("jobs = %d, want 3", got)
	}

	s.queueDepth.Set(10)

	if got := len(s.classifyJobs(hashes)); got != 0 {
		t.Fatalf("jobs over depth = %d, want 0", got)
	}
}
