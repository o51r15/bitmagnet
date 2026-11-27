package prowlarr

import (
	"context"
	"fmt"
	"sync"
	"time"

	"go.uber.org/zap"
)

const (
	probeLimit       = 25
	probeTimeout     = 30 * time.Second
	probeConcurrency = 3
)

// classify settles what it can without searching. needsSearch is true when
// only a test search can tell.
func classify(ctx context.Context, idx Indexer, self selfDetector) (status CompatStatus, reason string, needsSearch bool) {
	switch {
	case idx.Protocol != "torrent":
		return CompatUsenet, "Usenet indexer: bitmagnet only indexes torrents", false
	case !idx.Enable:
		return CompatDisabled, "Disabled in Prowlarr", false
	}

	if ok, how := self.isSelf(ctx, idx); ok {
		return CompatSelf, "Points back at bitmagnet (" + how + ")", false
	}

	return CompatUntested, "", true
}

// probe runs a small test search: bitmagnet needs info hashes to import.
func probe(ctx context.Context, cl *prowlarrClient, idx Indexer) (CompatStatus, string) {
	ctx, cancel := context.WithTimeout(ctx, probeTimeout)
	defer cancel()

	results, err := cl.searchLimit(ctx, idx.ID, nil, probeLimit)
	if err != nil {
		return CompatError, "Test search failed: " + err.Error()
	}

	if len(results) == 0 {
		return CompatInconclusive, "The test search returned no results; it may still work"
	}

	hashes := 0

	for _, r := range results {
		if r.InfoHash != "" {
			hashes++
		}
	}

	switch {
	case hashes == 0:
		return CompatNoHashes, fmt.Sprintf("None of %d results had an info hash (private trackers usually hide it)", len(results))
	case hashes < len(results):
		return CompatCompatible, fmt.Sprintf("%d of %d results had info hashes", hashes, len(results))
	default:
		return CompatCompatible, ""
	}
}

// prober tests indexers in the background, a few at a time, and records the
// result in the store. Testing reports which indexers are in flight.
type prober struct {
	store  Store
	self   selfDetector
	logger *zap.SugaredLogger
	sem    chan struct{}

	mu      sync.Mutex
	testing map[int]bool
}

func newProber(store Store, self selfDetector, logger *zap.SugaredLogger) *prober {
	return &prober{store: store, self: self, logger: logger, sem: make(chan struct{}, probeConcurrency), testing: map[int]bool{}}
}

func (p *prober) Testing() map[int]bool {
	p.mu.Lock()
	defer p.mu.Unlock()

	out := make(map[int]bool, len(p.testing))
	for id := range p.testing {
		out[id] = true
	}

	return out
}

// Start tests the given indexers asynchronously; indexers already being
// tested are skipped. done (optional) is called when the batch finishes.
func (p *prober) Start(ctx context.Context, cl *prowlarrClient, indexers []Indexer, done func()) {
	var batch []Indexer

	p.mu.Lock()
	for _, idx := range indexers {
		if !p.testing[idx.ID] {
			p.testing[idx.ID] = true
			batch = append(batch, idx)
		}
	}
	p.mu.Unlock()

	var wg sync.WaitGroup

	for _, idx := range batch {
		wg.Add(1)

		go func(idx Indexer) {
			defer wg.Done()
			defer func() {
				p.mu.Lock()
				delete(p.testing, idx.ID)
				p.mu.Unlock()
			}()

			status, reason, needsSearch := classify(ctx, idx, p.self)
			if needsSearch {
				select {
				case p.sem <- struct{}{}:
				case <-ctx.Done():
					return
				}
				status, reason = probe(ctx, cl, idx)
				<-p.sem
			}

			if err := p.store.SaveProbe(ctx, idx.ID, idx.Name, status, reason); err != nil {
				p.logger.Warnw("prowlarr: could not save test result", "indexer_id", idx.ID, "error", err)
			}
		}(idx)
	}

	go func() {
		wg.Wait()

		if done != nil {
			done()
		}
	}()
}
