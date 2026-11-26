package blocking

import (
	"context"
	"fmt"
	"sync"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"github.com/jackc/pgx/v5/pgxpool"
)

func newManager(pool *pgxpool.Pool) *manager {
	return &manager{
		pool:          pool,
		buffer:        make(map[protocol.ID]struct{}),
		maxBufferSize: 1000,
		maxFlushWait:  time.Hour,
	}
}

func idFor(instance, round, i int) protocol.ID {
	var id protocol.ID
	copy(id[:], fmt.Sprintf("i%02d-r%02d-n%04d", instance, round, i))

	return id
}

// Several managers sharing one database stand in for the main container and
// the DHT sidecar, which each run their own manager against the same bloom
// filter. Every flush must succeed and no instance may overwrite hashes
// another instance already wrote.
func TestConcurrentFlushesFromSeparateInstances(t *testing.T) {
	db := pgtest.New(t)
	ctx := context.Background()

	// Each flush rewrites the whole filter (~2 s over a LAN), so keep the
	// count low; 4 instances still overlap enough to hit both races without
	// the advisory lock.
	const instances, rounds, perRound = 4, 3, 50

	var (
		wg   sync.WaitGroup
		mu   sync.Mutex
		errs []error
	)

	for inst := 0; inst < instances; inst++ {
		wg.Add(1)

		go func(inst int) {
			defer wg.Done()

			m := newManager(db.Pool)

			for r := 0; r < rounds; r++ {
				ids := make([]protocol.ID, 0, perRound)
				for i := 0; i < perRound; i++ {
					ids = append(ids, idFor(inst, r, i))
				}

				if err := m.Block(ctx, ids, true); err != nil {
					mu.Lock()
					errs = append(errs, fmt.Errorf("instance %d round %d: %w", inst, r, err))
					mu.Unlock()
				}
			}
		}(inst)
	}

	wg.Wait()

	for _, err := range errs {
		t.Error(err)
	}

	// A fresh instance reading the persisted filter must see every hash.
	reader := newManager(db.Pool)

	var all []protocol.ID

	for inst := 0; inst < instances; inst++ {
		for r := 0; r < rounds; r++ {
			for i := 0; i < perRound; i++ {
				all = append(all, idFor(inst, r, i))
			}
		}
	}

	passed, err := reader.Filter(ctx, all)
	if err != nil {
		t.Fatal(err)
	}

	if len(passed) != 0 {
		t.Fatalf("lost updates: %d of %d blocked hashes are missing from the persisted filter", len(passed), len(all))
	}

	var rows int
	if err := db.Pool.QueryRow(ctx, `SELECT count(*) FROM bloom_filters WHERE key = $1`,
		blockedTorrentsBloomFilterKey).Scan(&rows); err != nil {
		t.Fatal(err)
	}

	if rows != 1 {
		t.Fatalf("expected exactly one bloom filter row, got %d", rows)
	}
}

func TestFilterPassesUnblockedHashes(t *testing.T) {
	db := pgtest.New(t)
	ctx := context.Background()

	m := newManager(db.Pool)
	if err := m.Block(ctx, []protocol.ID{idFor(0, 0, 1)}, true); err != nil {
		t.Fatal(err)
	}

	passed, err := newManager(db.Pool).Filter(ctx, []protocol.ID{idFor(0, 0, 1), idFor(0, 0, 2)})
	if err != nil {
		t.Fatal(err)
	}

	if len(passed) != 1 || passed[0] != idFor(0, 0, 2) {
		t.Fatalf("expected only the unblocked hash to pass, got %v", passed)
	}
}
