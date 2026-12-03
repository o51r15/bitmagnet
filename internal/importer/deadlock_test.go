package importer

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"sync"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/database/dao"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"github.com/jackc/pgx/v5/pgconn"
)

func roundHash(round, i int) protocol.ID {
	var h protocol.ID
	copy(h[:], fmt.Sprintf("dl-r%03d-i%05d-xxxx", round, i))

	return h
}

func isDeadlock(err error) bool {
	var pgErr *pgconn.PgError
	if errors.As(err, &pgErr) {
		return pgErr.Code == "40P01"
	}

	return err != nil && strings.Contains(err.Error(), "deadlock detected")
}

// Two imports from different indexers writing the same new torrents in
// opposite orders (two Prowlarr crawls after a restart, say) used to deadlock: each locked
// the rows of its own order first. Written in one fixed order, neither waits
// on the other while holding a row it needs.
func TestConcurrentImportsDoNotDeadlock(t *testing.T) {
	db := pgtest.New(t).Gorm
	imp := importer{dao: dao.Use(db)}

	const rounds, perBatch = 4, 2000

	deadlocks := 0

	for round := 0; round < rounds; round++ {
		forward := make([]Item, 0, perBatch)
		for i := 0; i < perBatch; i++ {
			forward = append(forward, Item{
				Source:      "test-src",
				InfoHash:    roundHash(round, i),
				Name:        fmt.Sprintf("Some.Show.S01E%02d.1080p", i%50),
				Size:        1,
				Title:       model.NewNullString("Some Show"),
				ContentType: model.NewNullContentType(model.ContentTypeTvShow),
			})
		}

		// The same releases from a second indexer, listed newest first.
		backward := make([]Item, perBatch)
		for i := range forward {
			item := forward[i]
			item.Source = "test-src-b"
			backward[perBatch-1-i] = item
		}

		var (
			wg    sync.WaitGroup
			mu    sync.Mutex
			errs  []error
			start = make(chan struct{})
		)

		for _, batch := range [][]Item{forward, backward} {
			wg.Add(1)

			go func(items []Item) {
				defer wg.Done()

				<-start

				ai := &activeImport{importer: imp, ctx: context.Background(), importedSources: map[string]struct{}{}}
				if err := ai.persistItems(items...); err != nil {
					mu.Lock()
					errs = append(errs, err)
					mu.Unlock()
				}
			}(batch)
		}

		close(start)
		wg.Wait()

		for _, err := range errs {
			if isDeadlock(err) {
				deadlocks++
			} else {
				t.Fatalf("round %d: %v", round, err)
			}
		}
	}

	if deadlocks > 0 {
		t.Fatalf("%d of %d rounds deadlocked", deadlocks, rounds)
	}
}
