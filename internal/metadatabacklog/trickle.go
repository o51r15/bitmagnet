package metadatabacklog

import (
	"context"
	"sync"
	"sync/atomic"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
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

	// First round shortly after start, so a restart does not wait a full interval.
	wait := 30 * time.Second

	for {
		select {
		case <-ctx.Done():
			return
		case <-t.kick:
		case <-time.After(wait):
		}

		t.round(ctx)

		_, every, ok := t.Config().Rate()
		if !ok {
			every = time.Minute
		}

		wait = every
	}
}

func (t *Trickle) round(ctx context.Context) {
	size, _, ok := t.Config().Rate()
	if !ok {
		t.setStatus(StatusOff, "")
		return
	}

	busy, err := t.Store.LiveWorkWaiting(ctx)
	if err != nil {
		t.setStatus(StatusError, err.Error())
		return
	}

	if busy {
		t.setStatus(StatusYielding, "")
		return
	}

	hashes, err := t.Store.Due(ctx, size)
	if err != nil {
		t.setStatus(StatusError, err.Error())
		return
	}

	if len(hashes) == 0 {
		t.setStatus(StatusIdle, "")
		return
	}

	t.setStatus(StatusWorking, "")

	pr, err := t.Processor.Get()
	if err != nil {
		t.setStatus(StatusError, err.Error())
		return
	}

	// Full classification: bitmagnet's own database first, then the providers.
	if err := pr.Process(ctx, processor.MessageParams{InfoHashes: hashes}); err != nil {
		t.Logger.Warnw("metadata backlog: lookup failed, retrying soon", "torrents", len(hashes), "error", err)

		if rerr := t.Store.RetrySoon(ctx, hashes); rerr != nil {
			t.Logger.Errorw("metadata backlog: could not reschedule", "error", rerr)
		}

		t.setStatus(StatusError, err.Error())

		return
	}

	matched, err := t.Store.Settle(ctx, hashes)
	if err != nil {
		t.setStatus(StatusError, err.Error())
		return
	}

	t.count(int64(len(hashes)), matched)
	t.Logger.Infow("metadata backlog: round done", "looked_up", len(hashes), "matched", matched)
	t.setStatus(StatusLooked, "")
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
