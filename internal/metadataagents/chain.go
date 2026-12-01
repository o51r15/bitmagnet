package metadataagents

import (
	"context"
	"errors"
	"fmt"
	"sort"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/classifier/classification"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/tmdb"
	"go.uber.org/zap"
	"golang.org/x/sync/singleflight"
)

// QueryKind is what to search for.
type QueryKind int

const (
	KindMovie QueryKind = iota
	KindShow
	KindBook
)

// Query is one lookup.
type Query struct {
	ContentType model.ContentType
	Kind        QueryKind
	Title       string
	Year        model.Year
	// Name is the torrent's name; book agents read title and author from it.
	Name string
}

// NewQuery builds a lookup for a classified torrent. Anything that is not a
// TV show is looked up as a movie, as bitmagnet always has.
func NewQuery(ct model.NullContentType, title string, year model.Year) Query {
	q := Query{ContentType: model.ContentTypeMovie, Kind: KindMovie, Title: title, Year: year}

	if ct.Valid {
		switch ct.ContentType {
		case model.ContentTypeTvShow:
			q.ContentType, q.Kind = model.ContentTypeTvShow, KindShow
		case model.ContentTypeXxx:
			q.ContentType = model.ContentTypeXxx
		case model.ContentTypeEbook, model.ContentTypeAudiobook, model.ContentTypeComic:
			q.ContentType, q.Kind = ct.ContentType, KindBook
		}
	}

	return q
}

type searcher interface {
	search(ctx context.Context, q Query, countRequest func()) (model.Content, error)
}

// WaitError means a lookup could not be completed now: an agent that should
// answer is at its daily cap, failing, or paused after repeated failures. The
// torrent stays unmatched and is looked up again from Until.
type WaitError struct {
	Agent string
	Until time.Time
	// Unavailable is true when the agent failed or is paused, false for a daily cap.
	Unavailable bool
}

func (e WaitError) Error() string {
	if e.Unavailable {
		return fmt.Sprintf("metadata agent %s unavailable; looking up again from %s", e.Agent, e.Until.Format(time.RFC3339))
	}

	return fmt.Sprintf("metadata agent %q reached its daily limit; waiting until %s", e.Agent, e.Until.Format(time.RFC3339))
}

// After an agent error the torrent is looked up again after retryAfterError.
// pauseAfter errors in a row pause the agent: pauseBase the first time,
// doubling each time it fails again on its return, up to pauseMax.
const (
	retryAfterError = 15 * time.Minute
	pauseAfter      = 5
	pauseBase       = 10 * time.Minute
	pauseMax        = time.Hour
)

// nowFunc is the clock; tests replace it.
var nowFunc = time.Now

// AsWait returns the wait when err is one.
func AsWait(err error) (WaitError, bool) {
	var w WaitError
	ok := errors.As(err, &w)

	return w, ok
}

type liveAgent struct {
	row      Row
	searcher searcher

	requests        atomic.Int64 // calls for new torrents today
	backlogRequests atomic.Int64 // calls for backfill today
	lookups         atomic.Int64
	matches         atomic.Int64
	lastErr         atomic.Value // string

	// failures counts errors in a row; pausedUntil (unix nanoseconds, 0 = not
	// paused) and pauses (pauses in a row, for the back-off) follow from it.
	failures    atomic.Int64
	pausedUntil atomic.Int64
	pauses      atomic.Int64
}

// paused reports whether the agent is resting after repeated errors.
func (a *liveAgent) paused(now time.Time) (time.Time, bool) {
	until := a.pausedUntil.Load()
	if until == 0 || now.UnixNano() >= until {
		return time.Time{}, false
	}

	return time.Unix(0, until), true
}

// healthy records an answer (a match or a clean "no match").
func (a *liveAgent) healthy() {
	a.failures.Store(0)
	a.pauses.Store(0)
	a.pausedUntil.Store(0)
}

// failed records an error and returns when the torrent should be looked up
// again, and whether this error paused the agent.
func (a *liveAgent) failed(now time.Time) (time.Time, bool) {
	if a.failures.Add(1) < pauseAfter {
		return now.Add(retryAfterError), false
	}

	a.failures.Store(0)

	d := pauseBase << min(a.pauses.Add(1)-1, 6)
	if d > pauseMax {
		d = pauseMax
	}

	until := now.Add(d)
	a.pausedUntil.Store(until.UnixNano())

	return until, true
}

// Chain holds the agents in order and runs lookups through them.
type Chain struct {
	store  Store
	tmdb   func() (tmdb.Client, error)
	tmdbOn func() bool
	logger *zap.SugaredLogger

	mu     sync.RWMutex
	agents []*liveAgent
	loaded bool
	day    string
	dirty  atomic.Bool

	// flight shares one lookup between identical queries running at once;
	// misses remembers titles no agent recognised.
	flight singleflight.Group
	misses missMemory

	stop     chan struct{}
	stopOnce sync.Once
}

func NewChain(store Store, tmdbClient func() (tmdb.Client, error), tmdbOn func() bool, logger *zap.SugaredLogger) *Chain {
	return &Chain{store: store, tmdb: tmdbClient, tmdbOn: tmdbOn, logger: logger, stop: make(chan struct{})}
}

var eligible atomic.Value // []string

func init() { eligible.Store([]string{"movie", "tv_show"}) }

// EligibleTypes are the content types at least one enabled agent is asked
// about. The lookup backlog only holds torrents of these types.
func EligibleTypes() []string { return eligible.Load().([]string) }

func today() string { return time.Now().Format("2006-01-02") }

func nextMidnight() time.Time {
	now := time.Now()
	return time.Date(now.Year(), now.Month(), now.Day()+1, 0, 0, 0, 0, now.Location())
}

// Reload reads the agents from the database. Counters carry over for agents
// that still exist.
func (c *Chain) Reload(ctx context.Context) error {
	rows, err := c.store.List(ctx)
	if err != nil {
		return err
	}

	c.mu.Lock()
	defer c.mu.Unlock()

	old := make(map[int]*liveAgent, len(c.agents))
	for _, a := range c.agents {
		old[a.row.ID] = a
	}

	var usage map[int]Usage

	if !c.loaded {
		c.day = today()

		usage, err = c.store.UsageOn(ctx, c.day)
		if err != nil {
			c.logger.Warnw("metadata agents: could not load today's usage", "error", err)
		}

		go c.flushLoop()
	}

	agents := make([]*liveAgent, 0, len(rows))
	types := map[string]bool{}

	for _, r := range rows {
		a := &liveAgent{row: r}

		switch r.Kind {
		case KindTMDB:
			a.searcher = tmdbSearcher{client: c.tmdb}
		case KindPlex:
			a.searcher = newPlexSearcher(r)
		case KindABS:
			a.searcher = newABSSearcher(r)
		default:
			continue
		}

		if prev, ok := old[r.ID]; ok {
			a.requests.Store(prev.requests.Load())
			a.backlogRequests.Store(prev.backlogRequests.Load())
			a.lookups.Store(prev.lookups.Load())
			a.matches.Store(prev.matches.Load())

			// A pause carries over unless the address or key changed: that is
			// usually the fix, so the agent is tried again at once.
			if prev.row.URL == r.URL && prev.row.Token == r.Token {
				a.failures.Store(prev.failures.Load())
				a.pausedUntil.Store(prev.pausedUntil.Load())
				a.pauses.Store(prev.pauses.Load())

				if e, ok := prev.lastErr.Load().(string); ok {
					a.lastErr.Store(e)
				}
			}
		} else if u, ok := usage[r.ID]; ok {
			a.requests.Store(u.Requests)
			a.backlogRequests.Store(u.BacklogRequests)
			a.lookups.Store(u.Lookups)
			a.matches.Store(u.Matches)
		}

		agents = append(agents, a)

		if c.active(r) {
			for _, t := range r.Types() {
				types[t] = true
			}
		}
	}

	list := make([]string, 0, len(types))
	for t := range types {
		list = append(list, t)
	}

	sort.Strings(list)
	eligible.Store(list)

	c.agents = agents
	c.loaded = true

	// The agents may have changed: a title one set missed, another may know.
	c.misses.clear()

	return nil
}

func (c *Chain) active(r Row) bool {
	if !r.Enabled {
		return false
	}

	if r.Kind == KindTMDB && c.tmdbOn != nil && !c.tmdbOn() {
		return false
	}

	return true
}

func (c *Chain) ensureLoaded(ctx context.Context) error {
	c.mu.RLock()
	loaded := c.loaded
	c.mu.RUnlock()

	if loaded {
		return nil
	}

	return c.Reload(ctx)
}

// rollDay resets counters at midnight.
func (c *Chain) rollDay() {
	d := today()

	c.mu.RLock()
	same := c.day == d
	c.mu.RUnlock()

	if same {
		return
	}

	c.flush()

	c.mu.Lock()
	if c.day != d {
		c.day = d
		for _, a := range c.agents {
			a.requests.Store(0)
			a.backlogRequests.Store(0)
			a.lookups.Store(0)
			a.matches.Store(0)
		}
	}
	c.mu.Unlock()
}

type backlogKey struct{}

// ForBacklog marks lookups made for the metadata backlog (backfill): they are
// counted against each agent's backfill limit, not its new-torrent limit.
func ForBacklog(ctx context.Context) context.Context {
	return context.WithValue(ctx, backlogKey{}, true)
}

func isBacklog(ctx context.Context) bool {
	v, _ := ctx.Value(backlogKey{}).(bool)
	return v
}

// atCap is true when an agent cannot afford another lookup (two requests)
// today under the limit that applies: backfill or new torrents. A limit of 0
// means no limit.
func atCap(a *liveAgent, backlog bool) bool {
	limit, used := int64(a.row.DailyCap), a.requests.Load()
	if backlog {
		limit, used = int64(a.row.BacklogCap), a.backlogRequests.Load()
	}

	return limit > 0 && used+2 > limit
}

// BacklogBlock says why a content type cannot be backfilled right now.
type BacklogBlock struct {
	Type   string    `json:"type"`
	Agents []string  `json:"agents"`
	Until  time.Time `json:"until"`
	// Reason is "limit" when every agent for the type is at its backfill limit
	// (or paused), "none" when no enabled agent looks the type up.
	Reason string `json:"reason"`
}

// BacklogBlocked reports, for each content type given, whether backfill has
// to wait: every enabled agent for it is at its backfill limit or paused.
// Rounds leave those types out until the time given.
func (c *Chain) BacklogBlocked(ctx context.Context, types []string) map[string]BacklogBlock {
	out := map[string]BacklogBlock{}

	if err := c.ensureLoaded(ctx); err != nil {
		return out
	}

	c.rollDay()

	c.mu.RLock()
	agents := c.agents
	c.mu.RUnlock()

	now := nowFunc()

	for _, t := range types {
		b := BacklogBlock{Type: t, Reason: "none"}
		usable := false

		for _, a := range agents {
			if !c.active(a.row) || !a.row.Supports(t) {
				continue
			}

			b.Reason = "limit"
			b.Agents = append(b.Agents, a.row.Name)

			switch until, paused := a.paused(now); {
			case paused:
				if b.Until.IsZero() || until.Before(b.Until) {
					b.Until = until
				}
			case atCap(a, true):
				if mid := nextMidnight(); b.Until.IsZero() || mid.Before(b.Until) {
					b.Until = mid
				}
			default:
				usable = true
			}
		}

		if !usable {
			out[t] = b
		}
	}

	return out
}

// Search asks the agents in order. The first match wins.
//
// An agent at its daily limit (for new torrents, or for backfill when the
// lookup is backlog work), that fails, or that is paused after failing
// repeatedly, is passed over:
// the agents after it are still asked, and a match from one of them is kept.
// When none matches, the search ends with a WaitError (Unavailable) so the
// torrent is saved unmatched and looked up again later, instead of failing
// its whole classification job.
//
// Identical queries running at the same time share one lookup, and a title
// that every agent cleanly missed is remembered for a week (see misses.go).
func (c *Chain) Search(ctx context.Context, q Query) (model.Content, error) {
	if err := c.ensureLoaded(ctx); err != nil {
		return model.Content{}, err
	}

	c.rollDay()

	key := lookupKey(q)
	if c.misses.has(key, nowFunc()) {
		return model.Content{}, classification.ErrUnmatched
	}

	// The key also carries whether this is backlog work: backlog and live
	// lookups have different shares of the daily caps.
	flightKey := key
	if isBacklog(ctx) {
		flightKey = "b|" + key
	}

	v, err, _ := c.flight.Do(flightKey, func() (any, error) {
		return c.search(ctx, q)
	})
	if err != nil {
		if errors.Is(err, classification.ErrUnmatched) {
			c.misses.add(key, nowFunc())
		}

		return model.Content{}, err
	}

	return v.(model.Content), nil
}

// MissesRemembered is how many lookups were answered from remembered misses
// since the start.
func (c *Chain) MissesRemembered() int64 { return c.misses.hits.Load() }

func (c *Chain) search(ctx context.Context, q Query) (model.Content, error) {
	c.mu.RLock()
	agents := c.agents
	c.mu.RUnlock()

	var (
		skipped []string
		retry   time.Time
		backlog = isBacklog(ctx)
	)

	skip := func(a *liveAgent, until time.Time) {
		skipped = append(skipped, a.row.Name)

		if retry.IsZero() || until.Before(retry) {
			retry = until
		}
	}

	for _, a := range agents {
		if !c.active(a.row) || !a.row.Supports(string(q.ContentType)) {
			continue
		}

		// At its daily limit: passed over like a paused agent. The agents after it
		// are still asked; if none matches, the torrent waits for the reset
		// rather than counting as a miss.
		if atCap(a, backlog) {
			skip(a, nextMidnight())
			continue
		}

		if until, ok := a.paused(nowFunc()); ok {
			skip(a, until)
			continue
		}

		content, err := c.run(ctx, a, q)
		if err == nil {
			return c.canonical(ctx, content), nil
		}

		if errors.Is(err, classification.ErrUnmatched) {
			continue
		}

		if ctx.Err() != nil {
			// Shutting down or out of time: not the agent's fault.
			return model.Content{}, ctx.Err()
		}

		until, paused := a.failed(nowFunc())
		if paused {
			c.logger.Warnw("metadata agent paused after repeated errors; its torrents will be looked up again",
				"agent", a.row.Name, "until", until.Format(time.RFC3339), "error", err)
		}

		skip(a, until)
	}

	if len(skipped) > 0 {
		return model.Content{}, WaitError{Agent: strings.Join(skipped, ", "), Until: retry, Unavailable: true}
	}

	return model.Content{}, classification.ErrUnmatched
}

func (c *Chain) run(ctx context.Context, a *liveAgent, q Query) (model.Content, error) {
	a.lookups.Add(1)
	c.dirty.Store(true)

	// Calls count against the limit that applies: backfill or new torrents.
	counter := &a.requests
	if isBacklog(ctx) {
		counter = &a.backlogRequests
	}

	countRequest := func() { counter.Add(1) }
	if a.row.Kind == KindTMDB {
		// TMDB has no daily cap; a lookup is a search plus a details call.
		countRequest = nil
		counter.Add(2)
	}

	content, err := a.searcher.search(ctx, q, countRequest)

	switch {
	case err == nil:
		a.matches.Add(1)
		a.lastErr.Store("")
		a.healthy()
	case errors.Is(err, classification.ErrUnmatched):
		a.lastErr.Store("")
		a.healthy()
	default:
		a.lastErr.Store(err.Error())
	}

	return content, err
}

// Test runs one lookup against one agent, ignoring the order and the cap.
func (c *Chain) Test(ctx context.Context, id int, q Query) (model.Content, error) {
	if err := c.ensureLoaded(ctx); err != nil {
		return model.Content{}, err
	}

	c.mu.RLock()
	defer c.mu.RUnlock()

	for _, a := range c.agents {
		if a.row.ID == id {
			return c.run(ctx, a, q)
		}
	}

	return model.Content{}, ErrNotFound
}

// Status is an agent with today's counters.
type Status struct {
	Row
	Types     []string   `json:"contentTypes"`
	HasToken  bool       `json:"hasToken"`
	Active    bool       `json:"active"`
	Today     Usage      `json:"today"`
	WaitUntil *time.Time `json:"waitUntil,omitempty"`
	// BacklogWaitUntil is set when the backfill limit is reached for today.
	BacklogWaitUntil *time.Time `json:"backlogWaitUntil,omitempty"`
	// PausedUntil is set while the agent rests after repeated errors.
	PausedUntil *time.Time `json:"pausedUntil,omitempty"`
	LastError   string     `json:"lastError,omitempty"`
}

func (c *Chain) Statuses(ctx context.Context) ([]Status, error) {
	if err := c.ensureLoaded(ctx); err != nil {
		return nil, err
	}

	c.rollDay()

	c.mu.RLock()
	defer c.mu.RUnlock()

	out := make([]Status, 0, len(c.agents))

	for _, a := range c.agents {
		s := Status{
			Row:      a.row,
			Types:    a.row.Types(),
			HasToken: a.row.Token != "",
			Active:   c.active(a.row),
			Today: Usage{
				Requests:        a.requests.Load(),
				BacklogRequests: a.backlogRequests.Load(),
				Lookups:         a.lookups.Load(),
				Matches:         a.matches.Load(),
			},
		}

		if atCap(a, false) {
			until := nextMidnight()
			s.WaitUntil = &until
		}

		if atCap(a, true) {
			until := nextMidnight()
			s.BacklogWaitUntil = &until
		}

		if until, ok := a.paused(nowFunc()); ok {
			s.PausedUntil = &until
		}

		if e, ok := a.lastErr.Load().(string); ok {
			s.LastError = e
		}

		out = append(out, s)
	}

	return out, nil
}

func (c *Chain) flushLoop() {
	t := time.NewTicker(time.Minute)
	defer t.Stop()

	for {
		select {
		case <-c.stop:
			return
		case <-t.C:
			c.rollDay()
			c.flush()
		}
	}
}

// flush saves today's counters.
func (c *Chain) flush() {
	if !c.dirty.Swap(false) {
		return
	}

	c.mu.RLock()
	day := c.day
	usage := make(map[int]Usage, len(c.agents))

	for _, a := range c.agents {
		usage[a.row.ID] = Usage{
			Requests: a.requests.Load(), BacklogRequests: a.backlogRequests.Load(),
			Lookups: a.lookups.Load(), Matches: a.matches.Load(),
		}
	}
	c.mu.RUnlock()

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	if err := c.store.SaveUsage(ctx, day, usage); err != nil {
		c.dirty.Store(true)
		c.logger.Warnw("metadata agents: could not save usage", "error", err)
	}
}

// Close saves counters and stops the background saver.
func (c *Chain) Close() {
	c.stopOnce.Do(func() { close(c.stop) })
	c.flush()
}
