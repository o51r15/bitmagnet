package server

import (
	"context"
	"fmt"
	"sync/atomic"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/database/dao"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/queue/handler"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"go.uber.org/zap/zaptest"
	"golang.org/x/sync/semaphore"
)

// Regression test: polled jobs used to run one at a time whatever the
// handler's Concurrency, because the next poll was only triggered after the
// previous job had finished.
func TestPolledJobsRunConcurrently(t *testing.T) {
	db := pgtest.New(t)

	const jobs, conc = 6, 3

	for i := range jobs {
		if err := db.Gorm.Exec(`INSERT INTO queue_jobs
			(fingerprint, queue, payload, run_after, archival_duration, created_at)
			VALUES (?, 'conc_test', '{}', now() - interval '1 minute', interval '1 hour', now())`,
			fmt.Sprintf("fp-%d", i)).Error; err != nil {
			t.Fatal(err)
		}
	}

	var active, peak, done atomic.Int32

	h := handler.New("conc_test", func(context.Context, model.QueueJob) error {
		n := active.Add(1)
		for {
			p := peak.Load()
			if n <= p || peak.CompareAndSwap(p, n) {
				break
			}
		}
		time.Sleep(300 * time.Millisecond)
		active.Add(-1)
		done.Add(1)

		return nil
	}, handler.Concurrency(conc))
	h.CheckInterval = time.Hour // only the "job claimed" reschedule may trigger polls

	sh := serverHandler{
		Handler: h,
		sem:     semaphore.NewWeighted(int64(conc)),
		query:   dao.Use(db.Gorm),
		logger:  zaptest.NewLogger(t).Sugar(),
	}

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	go sh.start(ctx)

	deadline := time.Now().Add(10 * time.Second)
	for done.Load() < jobs && time.Now().Before(deadline) {
		time.Sleep(50 * time.Millisecond)
	}

	if done.Load() != jobs {
		t.Fatalf("processed %d of %d jobs", done.Load(), jobs)
	}

	if peak.Load() != conc {
		t.Fatalf("peak concurrency %d, want %d", peak.Load(), conc)
	}

	// Let the final status UPDATE commit before reading it back.
	time.Sleep(200 * time.Millisecond)

	var processed int64
	db.Gorm.Raw(`SELECT count(*) FROM queue_jobs WHERE queue = 'conc_test' AND status = 'processed'`).Scan(&processed)

	if processed != jobs {
		t.Fatalf("%d jobs marked processed, want %d", processed, jobs)
	}
}
