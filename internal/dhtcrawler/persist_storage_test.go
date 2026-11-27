package dhtcrawler

import (
	"context"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/concurrency"
	"github.com/bitmagnet-io/bitmagnet/internal/storageguard"
	"github.com/prometheus/client_golang/prometheus"
	"github.com/prometheus/client_golang/prometheus/testutil"
	"go.uber.org/zap"
)

// With the storage limit exceeded, persisted batches are dropped before any
// database access (dao is nil here, so touching it would panic).
func TestPersistSkipsBatchesWhenStorageLimitExceeded(t *testing.T) {
	guard := storageguard.New(storageguard.Config{MaxDatabaseSize: "1B"},
		func(context.Context) (uint64, error) { return 10, nil }, zap.NewNop().Sugar())

	deadline := time.Now().Add(2 * time.Second)
	for !guard.Exceeded() {
		if time.Now().After(deadline) {
			t.Fatal("guard never reported exceeded")
		}

		time.Sleep(5 * time.Millisecond)
	}

	counter := prometheus.NewCounterVec(prometheus.CounterOpts{Name: "t"}, []string{"entity"})
	c := &crawler{
		persistTorrents: concurrency.NewBatchingChannel[infoHashWithMetaInfo](10, 3, 10*time.Millisecond),
		persistedTotal:  counter,
		storageGuard:    guard,
		logger:          zap.NewNop().Sugar(),
	}

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	go c.runPersistTorrents(ctx)

	for range 3 {
		c.persistTorrents.In() <- infoHashWithMetaInfo{}
	}

	skipped := counter.With(prometheus.Labels{"entity": "SkippedStorageLimit"})

	deadline = time.Now().Add(2 * time.Second)
	for testutil.ToFloat64(skipped) < 3 {
		if time.Now().After(deadline) {
			t.Fatalf("skipped = %v, want 3", testutil.ToFloat64(skipped))
		}

		time.Sleep(5 * time.Millisecond)
	}
}
