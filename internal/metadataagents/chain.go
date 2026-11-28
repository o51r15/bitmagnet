package metadataagents

import (
	"context"
	"errors"
	"fmt"
	"sort"
	"sync"
	"sync/atomic"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/classifier/classification"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/tmdb"
	"go.uber.org/zap"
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

// WaitError means the agent that should answer has reached its daily cap.
type WaitError struct {
	Agent string
	Until time.Time
}

func (e WaitError) Error() string {
	return fmt.Sprintf("metadata agent %q reached its daily limit; waiting until %s", e.Agent, e.Until.Format(time.RFC3339))
}

// AsWait returns the wait when err is one.
func AsWait(err error) (WaitError, bool) {
	var w WaitError
	ok := errors.As(err, &w)

	return w, ok
}

type liveAgent struct {
	row      Row
	searcher searcher

	requests atomic.Int64
	lookups  atomic.Int64
	matches  atomic.Int64
	lastErr  atomic.Value // string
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
			a.lookups.Store(prev.lookups.Load())
			a.matches.Store(prev.matches.Load())
		} else if u, ok := usage[r.ID]; ok {
			a.requests.Store(u.Requests)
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
			a.lookups.Store(0)
			a.matches.Store(0)
		}
	}
	c.mu.Unlock()
}

// atCap is true when an agent cannot afford another lookup (two requests) today.
func atCap(a *liveAgent) bool {
	return a.row.DailyCap > 0 && a.requests.Load()+2 > int64(a.row.DailyCap)
}

// Search asks the agents in order. The first match wins. An agent at its
// daily cap stops the search with a WaitError instead of passing the torrent
// on, so its torrents wait for it rather than falling to a lower agent.
func (c *Chain) Search(ctx context.Context, q Query) (model.Content, error) {
	if err := c.ensureLoaded(ctx); err != nil {
		return model.Content{}, err
	}

	c.rollDay()

	c.mu.RLock()
	agents := c.agents
	c.mu.RUnlock()

	for _, a := range agents {
		if !c.active(a.row) || !a.row.Supports(string(q.ContentType)) {
			continue
		}

		if atCap(a) {
			return model.Content{}, WaitError{Agent: a.row.Name, Until: nextMidnight()}
		}

		content, err := c.run(ctx, a, q)
		if err == nil {
			return content, nil
		}

		if !errors.Is(err, classification.ErrUnmatched) {
			return model.Content{}, fmt.Errorf("metadata agent %q: %w", a.row.Name, err)
		}
	}

	return model.Content{}, classification.ErrUnmatched
}

func (c *Chain) run(ctx context.Context, a *liveAgent, q Query) (model.Content, error) {
	a.lookups.Add(1)
	c.dirty.Store(true)

	countRequest := func() { a.requests.Add(1) }
	if a.row.Kind == KindTMDB {
		// TMDB has no daily cap; a lookup is a search plus a details call.
		countRequest = nil
		a.requests.Add(2)
	}

	content, err := a.searcher.search(ctx, q, countRequest)

	switch {
	case err == nil:
		a.matches.Add(1)
		a.lastErr.Store("")
	case errors.Is(err, classification.ErrUnmatched):
		a.lastErr.Store("")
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
	LastError string     `json:"lastError,omitempty"`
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
				Requests: a.requests.Load(),
				Lookups:  a.lookups.Load(),
				Matches:  a.matches.Load(),
			},
		}

		if atCap(a) {
			until := nextMidnight()
			s.WaitUntil = &until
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
		usage[a.row.ID] = Usage{Requests: a.requests.Load(), Lookups: a.lookups.Load(), Matches: a.matches.Load()}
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
