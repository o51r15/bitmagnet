package metadatabacklog

import (
	"context"
	"sync"
	"sync/atomic"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/metadataagents"
	"github.com/bitmagnet-io/bitmagnet/internal/processor"
	"go.uber.org/zap"
)

// Round outcomes, shown on the Settings page.
const (
	StatusIdle     = "idle"      // nothing due
	StatusOff      = "off"       // speed off or paused
	StatusYielding = "yielding"  // live classification has work waiting
	StatusWorking  = "working"   // a round is running
	StatusLooked   = "looked_up" // last round looked torrents up
	StatusError    = "error"     // last round failed; its torrents retry soon
)

// Trickle works through the backlog a small batch at a time.
type Trickle struct {
	Store     Store
	Processor lazy.Lazy[processor.Processor]
	Logger    *zap.SugaredLogger

	config atomic.Pointer[Config]
	kick   chan struct{}
	stop   chan struct{}
	done   chan struct{}

	mu           sync.Mutex
	day          string
	matchedToday int64
	lookedToday  int64
	lastRound    time.Time
	lastStatus   string
	lastError    string
}

func NewTrickle(cfg Config, store Store, proc lazy.Lazy[processor.Processor], logger *zap.SugaredLogger) *Trickle {
	t := &Trickle{
		Store:      store,
		Processor:  proc,
		Logger:     logger,
		kick:       make(chan struct{}, 1),
		lastStatus: StatusIdle,
	}
	t.config.Store(&cfg)

	return t
}

// SetConfig applies new speed settings without a restart.
func (t *Trickle) SetConfig(c Config) {
	t.config.Store(&c)

	select {
	case t.kick <- struct{}{}:
	default:
	}
}

func (t *Trickle) Config() Config { return *t.config.Load() }

// Start runs the loop until Stop. It is started with the queue server.
func (t *Trickle) Start(ctx context.Context) {
	t.stop = make(chan struct{})
	t.done = make(chan struct{})

	go t.loop(ctx)
}

func (t *Trickle) Stop() {
	if t.stop == nil {
		return
	}

	close(t.stop)
	<-t.done
}

func (t *Trickle) loop(ctx context.Context) {
	defer close(t.done)

	ctx, cancel := context.WithCancel(ctx)
	defer cancel()

	go func() {
		select {
		case <-t.stop:
			cancel()
		case <-ctx.Done():
		}
	}()

	go t.keyLoop(ctx)

	// First round shortly after start, so a restart does not wait a full interval.
	wait := 30 * time.Second

	for {
		select {
		case <-ctx.Done():
			return
		case <-t.kick:
		case <-time.After(wait):
		}

		started := time.Now()
		status := t.round(ctx)

		_, every, ok := t.Config().Rate()
		if !ok {
			every = time.Minute
		}

		wait = nextWait(status, every, time.Since(started))
	}
}

// keyBatch title keys are filled in at a time; a full batch is followed at
// once by the next, so a large re-check is keyed in minutes.
const keyBatch = 5000

// keyLoop fills in title keys for torrents entering the backlog, so rounds can
// take them in title order.
func (t *Trickle) keyLoop(ctx context.Context) {
	for {
		n, err := t.Store.KeyPending(ctx, keyBatch)
		if err != nil && ctx.Err() == nil {
			t.Logger.Warnw("metadata backlog: could not key titles", "error", err)
		}

		wait := time.Minute
		if err == nil && n == keyBatch {
			wait = 100 * time.Millisecond
		}

		select {
		case <-ctx.Done():
			return
		case <-time.After(wait):
		}
	}
}

// yieldRecheck is how soon the backlog looks again after giving way to live
// classification, instead of sitting out a whole interval.
const yieldRecheck = 20 * time.Second

// nextWait is the pause before the next round. A round that looked torrents up
// counts its own time inside the interval, so "200 every 5 minutes" holds
// however long the lookups take; a round that gave way to live work tries
// again soon.
func nextWait(status string, every, took time.Duration) time.Duration {
	switch status {
	case StatusYielding:
		return min(yieldRecheck, every)
	case StatusLooked:
		return max(every-took, time.Second)
	default:
		return every
	}
}

// round runs one batch and returns its outcome.
func (t *Trickle) round(ctx context.Context) string {
	size, _, ok := t.Config().Rate()
	if !ok {
		t.setStatus(StatusOff, "")
		return StatusOff
	}

	busy, err := t.Store.LiveWorkWaiting(ctx)
	if err != nil {
		t.setStatus(StatusError, err.Error())
		return StatusError
	}

	if busy {
		t.setStatus(StatusYielding, "")
		return StatusYielding
	}

	hashes, err := t.Store.Due(ctx, size)
	if err != nil {
		t.setStatus(StatusError, err.Error())
		return StatusError
	}

	if len(hashes) == 0 {
		t.setStatus(StatusIdle, "")
		return StatusIdle
	}

	t.setStatus(StatusWorking, "")

	pr, err := t.Processor.Get()
	if err != nil {
		t.setStatus(StatusError, err.Error())
		return StatusError
	}

	// Full classification: bitmagnet's own database first, then the providers.
	// Marked as backlog work: it may use only part of each agent's daily cap.
	if err := pr.Process(metadataagents.ForBacklog(ctx), processor.MessageParams{InfoHashes: hashes}); err != nil {
		t.Logger.Warnw("metadata backlog: lookup failed, retrying soon", "torrents", len(hashes), "error", err)

		if rerr := t.Store.RetrySoon(ctx, hashes); rerr != nil {
			t.Logger.Errorw("metadata backlog: could not reschedule", "error", rerr)
		}

		t.setStatus(StatusError, err.Error())

		return StatusError
	}

	matched, err := t.Store.Settle(ctx, hashes)
	if err != nil {
		t.setStatus(StatusError, err.Error())
		return StatusError
	}

	t.count(int64(len(hashes)), matched)
	t.Logger.Infow("metadata backlog: round done", "looked_up", len(hashes), "matched", matched)
	t.setStatus(StatusLooked, "")

	return StatusLooked
}

func (t *Trickle) setStatus(status, errMsg string) {
	t.mu.Lock()
	defer t.mu.Unlock()

	t.lastStatus = status
	t.lastError = errMsg

	if status != StatusWorking {
		t.lastRound = time.Now()
	}
}

func (t *Trickle) count(looked, matched int64) {
	t.mu.Lock()
	defer t.mu.Unlock()

	today := time.Now().Format("2006-01-02")
	if t.day != today {
		t.day, t.lookedToday, t.matchedToday = today, 0, 0
	}

	t.lookedToday += looked
	t.matchedToday += matched
}

// Snapshot is the worker's state for the Settings page.
type Snapshot struct {
	Status       string     `json:"status"`
	Error        string     `json:"error,omitempty"`
	LastRound    *time.Time `json:"lastRound,omitempty"`
	LookedToday  int64      `json:"lookedToday"`
	MatchedToday int64      `json:"matchedToday"`
}

func (t *Trickle) Snapshot() Snapshot {
	t.mu.Lock()
	defer t.mu.Unlock()

	s := Snapshot{Status: t.lastStatus, Error: t.lastError}
	if !t.lastRound.IsZero() {
		lr := t.lastRound
		s.LastRound = &lr
	}
	if t.day == time.Now().Format("2006-01-02") {
		s.LookedToday, s.MatchedToday = t.lookedToday, t.matchedToday
	}

	return s
}
