package prowlarr

import (
	"context"
	"slices"
	"sync"
	"time"
)

const (
	reconcileEvery = 10 * time.Minute
	retryEvery     = 60 * time.Second
)

type loopSpec struct {
	name       string
	interval   time.Duration
	categories []int
}

func (a loopSpec) equal(b loopSpec) bool {
	return a.name == b.name && a.interval == b.interval && slices.Equal(a.categories, b.categories)
}

type loop struct {
	cancel context.CancelFunc
	spec   loopSpec
}

// reconciler keeps one crawl loop per selected indexer, started, stopped or
// restarted to match the effective configuration whenever it changes.
type reconciler struct {
	c *crawler

	mu    sync.Mutex
	loops map[int]loop
	conn  Connection
	eff   Effective
	// lastErr is the most recent reconcile failure ("" when healthy).
	lastErr string

	kick chan struct{}
}

func newReconciler(c *crawler) *reconciler {
	return &reconciler{c: c, loops: map[int]loop{}, kick: make(chan struct{}, 1)}
}

// Kick asks for a reconcile soon (after a save); never blocks.
func (r *reconciler) Kick() {
	select {
	case r.kick <- struct{}{}:
	default:
	}
}

// Run reconciles now, then on every kick and every 10 minutes (60 s after a
// failure) until ctx is cancelled, when all loops are stopped.
func (r *reconciler) Run(ctx context.Context) {
	defer r.stopAll()

	for {
		wait := reconcileEvery

		if err := r.Reconcile(ctx); err != nil {
			if ctx.Err() != nil {
				return
			}

			r.c.logger.Warnw("prowlarr: could not apply configuration, retrying in 60s", "error", err)

			wait = retryEvery
		}

		select {
		case <-ctx.Done():
			return
		case <-r.kick:
		case <-time.After(wait):
		}
	}
}

// Reconcile makes the running loops match the effective configuration.
// On error, loops that are already running are left alone.
func (r *reconciler) Reconcile(ctx context.Context) error {
	eff, err := r.c.effective(ctx)
	if err != nil {
		r.setErr(err)
		return err
	}

	r.mu.Lock()
	r.eff = eff
	r.mu.Unlock()

	if eff.Origin == OriginNone {
		r.stopAll()
		r.c.client.Store(nil)
		r.setErr(nil)

		return nil
	}

	r.mu.Lock()
	connChanged := eff.Connection != r.conn
	r.mu.Unlock()

	if connChanged {
		r.stopAll()
		r.c.client.Store(newClient(eff.Connection.URL, eff.Connection.APIKey))
		r.mu.Lock()
		r.conn = eff.Connection
		r.mu.Unlock()
	}

	cl := r.c.client.Load()

	indexers, err := cl.getIndexers(ctx)
	if err != nil {
		r.setErr(err)
		return err
	}

	live := make(map[int]Indexer, len(indexers))
	for _, idx := range indexers {
		live[idx.ID] = idx
	}

	desired := make(map[int]loopSpec, len(eff.Crawl))

	for _, s := range eff.Crawl {
		idx, ok := live[s.ID]
		if !ok || idx.Protocol != "torrent" || !idx.Enable {
			continue
		}

		if self, how := r.c.self.isSelf(ctx, idx); self {
			r.c.logger.Warnw("prowlarr: skipping indexer that points back at bitmagnet (would re-import our own results)",
				"indexer_id", idx.ID, "name", idx.Name, "detected_by", how)

			continue
		}

		desired[s.ID] = loopSpec{name: idx.Name, interval: s.Interval, categories: s.Categories}
	}

	r.apply(ctx, desired)
	r.setErr(nil)

	return nil
}

func (r *reconciler) apply(ctx context.Context, desired map[int]loopSpec) {
	r.mu.Lock()
	defer r.mu.Unlock()

	for id, l := range r.loops {
		if spec, keep := desired[id]; !keep || !spec.equal(l.spec) {
			l.cancel()
			delete(r.loops, id)
		}
	}

	for id, spec := range desired {
		if _, running := r.loops[id]; running {
			continue
		}

		loopCtx, cancel := context.WithCancel(ctx)
		r.loops[id] = loop{cancel: cancel, spec: spec}

		go r.c.runIndexerLoop(loopCtx, id, spec)
	}
}

func (r *reconciler) stopAll() {
	r.mu.Lock()
	defer r.mu.Unlock()

	for id, l := range r.loops {
		l.cancel()
		delete(r.loops, id)
	}

	r.conn = Connection{}
}

func (r *reconciler) setErr(err error) {
	r.mu.Lock()
	defer r.mu.Unlock()

	if err == nil {
		r.lastErr = ""
	} else {
		r.lastErr = err.Error()
	}
}

// spec returns the running loop's spec for an indexer.
func (r *reconciler) spec(id int) (loopSpec, bool) {
	r.mu.Lock()
	defer r.mu.Unlock()

	l, ok := r.loops[id]

	return l.spec, ok
}

// running returns the ids of indexers with a crawl loop.
func (r *reconciler) running() []int {
	r.mu.Lock()
	defer r.mu.Unlock()

	ids := make([]int, 0, len(r.loops))
	for id := range r.loops {
		ids = append(ids, id)
	}

	slices.Sort(ids)

	return ids
}
