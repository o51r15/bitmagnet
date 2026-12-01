package metadatabacklog

import (
	"context"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/metadataagents"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"gorm.io/gorm"
)

func TestNextWait(t *testing.T) {
	every := 5 * time.Minute

	cases := []struct {
		status string
		took   time.Duration
		want   time.Duration
	}{
		// A round that looked torrents up counts its own time inside the interval.
		{StatusLooked, 90 * time.Second, 210 * time.Second},
		// A round longer than the interval starts the next one almost at once.
		{StatusLooked, 7 * time.Minute, time.Second},
		// Giving way to live work: look again soon, not after a whole interval.
		{StatusYielding, 0, yieldRecheck},
		// Nothing due, off, or an error: the plain interval.
		{StatusIdle, time.Second, every},
		{StatusError, time.Second, every},
	}

	for _, c := range cases {
		if got := nextWait(c.status, every, c.took); got != c.want {
			t.Errorf("%s after %v: got %v, want %v", c.status, c.took, got, c.want)
		}
	}

	// A custom interval shorter than the re-check is never stretched.
	if got := nextWait(StatusYielding, 10*time.Second, 0); got != 10*time.Second {
		t.Errorf("yield with a 10s interval: got %v", got)
	}
}

func addJob(t *testing.T, db *gorm.DB, id, queue, status string, dueAgo time.Duration) {
	t.Helper()
	mustExec(t, db, `INSERT INTO queue_jobs (id, fingerprint, queue, status, payload, run_after, archival_duration, created_at)
VALUES (?, ?, ?, ?, '{}', now() - ?::interval, '1 day', now())`, id, id, queue, status, dueAgo.String())
}

func TestLiveWorkWaiting(t *testing.T) {
	pg := pgtest.New(t)
	db := pg.Gorm
	s := Store{DB: lazy.New(func() (*gorm.DB, error) { return db, nil })}
	ctx := context.Background()

	busy := func(want bool, why string) {
		t.Helper()

		got, err := s.LiveWorkWaiting(ctx)
		if err != nil {
			t.Fatal(err)
		}

		if got != want {
			t.Errorf("%s: busy = %v, want %v", why, got, want)
		}
	}

	busy(false, "empty queue")

	addJob(t, db, "fresh", "process_torrent", "pending", 5*time.Second)
	busy(false, "a job that just arrived is not waiting yet")

	addJob(t, db, "other", "import_classify", "pending", 5*time.Minute)
	busy(false, "another queue does not count")

	addJob(t, db, "old", "process_torrent", "pending", time.Minute)
	busy(true, "a job due for a minute and not picked up is waiting")

	// The queue server holds a running job with FOR UPDATE until it finishes.
	tx := db.Begin()
	if err := tx.Exec(`SELECT 1 FROM queue_jobs WHERE id = 'old' FOR UPDATE`).Error; err != nil {
		t.Fatal(err)
	}

	busy(false, "a running job (locked by its worker) is not waiting")

	addJob(t, db, "retry", "process_torrent", "retry", time.Minute)
	busy(true, "a due retry that nobody is running is waiting")

	if err := tx.Rollback().Error; err != nil {
		t.Fatal(err)
	}

	// The check takes no lasting lock: a worker can still claim the job afterwards.
	var claimed []string
	if err := db.Raw(`SELECT id FROM queue_jobs WHERE id = 'old' FOR UPDATE NOWAIT`).Scan(&claimed).Error; err != nil || len(claimed) != 1 {
		t.Fatalf("job should be claimable after the check: %v %v", claimed, err)
	}
}

type fakeBlocker map[string]metadataagents.BacklogBlock

func (f fakeBlocker) BacklogBlocked(_ context.Context, _ []string) map[string]metadataagents.BacklogBlock {
	return f
}

func TestRunnableTypes(t *testing.T) {
	eligible := metadataagents.EligibleTypes() // movie, tv_show unless agents are loaded

	tr := NewTrickle(Config{Speed: SpeedNormal}, Store{}, nil, nil)
	if got := tr.RunnableTypes(context.Background()); len(got) != len(eligible) {
		t.Errorf("nothing chosen means every eligible type: %v", got)
	}

	tr.SetConfig(Config{Speed: SpeedNormal, Types: []string{"tv_show", "comic"}})
	if got := tr.RunnableTypes(context.Background()); len(got) != 1 || got[0] != "tv_show" {
		t.Errorf("only chosen types that an agent looks up: %v", got)
	}

	tr.Blocker = fakeBlocker{"tv_show": {Type: "tv_show", Reason: "limit"}}
	if got := tr.RunnableTypes(context.Background()); len(got) != 0 {
		t.Errorf("a type whose agents are all at their limit waits: %v", got)
	}
}
