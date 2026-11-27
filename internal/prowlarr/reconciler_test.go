package prowlarr

import (
	"context"
	"reflect"
	"sync"
	"testing"
	"time"

	"go.uber.org/zap"
)

type crawlCounter struct {
	mu     sync.Mutex
	starts map[int]int // loop starts per indexer (first crawl of each loop)
	specs  map[int]loopSpec
}

func newTestCrawler(t *testing.T, store Store, cfg Config) (*crawler, *crawlCounter) {
	t.Helper()

	cc := &crawlCounter{starts: map[int]int{}, specs: map[int]loopSpec{}}
	self := newSelfDetector("", ":3333")
	self.probeTitle = nil

	c := &crawler{
		config: cfg, store: store, logger: zap.NewNop().Sugar(),
		triggerChan: make(chan int, 10), stopped: make(chan struct{}), inflight: map[int]bool{},
		self: self, prober: newProber(store, self, zap.NewNop().Sugar()),
	}
	c.rec = newReconciler(c)
	c.crawlFn = func(_ context.Context, id int, spec loopSpec) {
		cc.mu.Lock()
		defer cc.mu.Unlock()
		cc.starts[id]++
		cc.specs[id] = spec
	}

	return c, cc
}

func (cc *crawlCounter) snapshot() map[int]int {
	cc.mu.Lock()
	defer cc.mu.Unlock()

	out := map[int]int{}
	for k, v := range cc.starts {
		out[k] = v
	}

	return out
}

func waitStarts(t *testing.T, cc *crawlCounter, want map[int]int) {
	t.Helper()

	deadline := time.Now().Add(2 * time.Second)
	for {
		got := cc.snapshot()
		if reflect.DeepEqual(got, want) {
			return
		}

		if time.Now().After(deadline) {
			t.Fatalf("loop starts = %v, want %v", got, want)
		}

		time.Sleep(10 * time.Millisecond)
	}
}

func TestReconcilerFollowsSelection(t *testing.T) {
	srv := fakeProwlarr(t, nil, nil)
	defer srv.Close()

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	store := newFakeStore()
	_ = store.SaveConnection(ctx, Connection{URL: srv.URL, APIKey: "k"})

	c, cc := newTestCrawler(t, store, Config{})

	// add 2 -> 2 loops
	_ = store.SaveSelections(ctx, []IndexerSelection{
		{ID: 20, Enabled: true, Interval: time.Hour}, {ID: 74, Enabled: true, Interval: time.Hour},
	})
	if err := c.rec.Reconcile(ctx); err != nil {
		t.Fatal(err)
	}

	waitStarts(t, cc, map[int]int{20: 1, 74: 1})

	if got := c.rec.running(); !reflect.DeepEqual(got, []int{20, 74}) {
		t.Fatalf("running %v", got)
	}

	// no change -> nothing restarted
	_ = c.rec.Reconcile(ctx)
	time.Sleep(50 * time.Millisecond)
	waitStarts(t, cc, map[int]int{20: 1, 74: 1})

	// remove 1 -> cancelled
	_ = store.SaveSelections(ctx, []IndexerSelection{{ID: 74, Enabled: false, Interval: time.Hour}})
	_ = c.rec.Reconcile(ctx)

	if got := c.rec.running(); !reflect.DeepEqual(got, []int{20}) {
		t.Fatalf("after removal running %v", got)
	}

	// change interval -> that loop restarts
	_ = store.SaveSelections(ctx, []IndexerSelection{{ID: 20, Enabled: true, Interval: 2 * time.Hour}})
	_ = c.rec.Reconcile(ctx)
	waitStarts(t, cc, map[int]int{20: 2, 74: 1})

	// The loop received the indexer's name from Prowlarr.
	cc.mu.Lock()
	name := cc.specs[20].name
	cc.mu.Unlock()

	if name != "The Pirate Bay" {
		t.Fatalf("spec name %q", name)
	}

	// change URL -> every loop restarts
	srv2 := fakeProwlarr(t, nil, nil)
	defer srv2.Close()

	_ = store.SaveConnection(ctx, Connection{URL: srv2.URL, APIKey: "k"})
	_ = c.rec.Reconcile(ctx)
	waitStarts(t, cc, map[int]int{20: 3, 74: 1})

	if c.client.Load().baseURL != srv2.URL {
		t.Fatal("client was not swapped")
	}
}

func TestReconcilerSkipsSelfAndDisabledInProwlarr(t *testing.T) {
	srv := fakeProwlarr(t, nil, nil)
	defer srv.Close()

	ctx := context.Background()
	store := newFakeStore()
	_ = store.SaveConnection(ctx, Connection{URL: srv.URL, APIKey: "k"})
	// 127 is a Torznab entry pointing at bitmagnet; 123 is disabled in Prowlarr.
	_ = store.SaveSelections(ctx, []IndexerSelection{
		{ID: 127, Enabled: true, Interval: time.Hour}, {ID: 123, Enabled: true, Interval: time.Hour},
		{ID: 74, Enabled: true, Interval: time.Hour},
	})

	c, cc := newTestCrawler(t, store, Config{})
	c.self = newSelfDetector("http://192.0.2.10:3333", ":3333")
	c.self.probeTitle = nil

	if err := c.rec.Reconcile(ctx); err != nil {
		t.Fatal(err)
	}

	waitStarts(t, cc, map[int]int{74: 1})
	c.rec.stopAll()
}

func TestReconcilerKeepsLoopsWhenProwlarrIsDown(t *testing.T) {
	srv := fakeProwlarr(t, nil, nil)

	ctx := context.Background()
	store := newFakeStore()
	_ = store.SaveConnection(ctx, Connection{URL: srv.URL, APIKey: "k"})
	_ = store.SaveSelections(ctx, []IndexerSelection{{ID: 20, Enabled: true, Interval: time.Hour}})

	c, _ := newTestCrawler(t, store, Config{})
	if err := c.rec.Reconcile(ctx); err != nil {
		t.Fatal(err)
	}

	srv.Close()

	if err := c.rec.Reconcile(ctx); err == nil {
		t.Fatal("expected an error with Prowlarr down")
	}

	if got := c.rec.running(); !reflect.DeepEqual(got, []int{20}) {
		t.Fatalf("loops should keep running while Prowlarr is unreachable, got %v", got)
	}

	c.rec.stopAll()
}

func TestReconcilerIdlesWithoutConnection(t *testing.T) {
	c, cc := newTestCrawler(t, newFakeStore(), Config{})

	if err := c.rec.Reconcile(context.Background()); err != nil {
		t.Fatal(err)
	}

	if len(c.rec.running()) != 0 || len(cc.snapshot()) != 0 || c.client.Load() != nil {
		t.Fatal("nothing should run without a connection")
	}
}

func TestTriggerOnlyCrawlsRunningIndexers(t *testing.T) {
	srv := fakeProwlarr(t, nil, nil)
	defer srv.Close()

	store := newFakeStore()
	_ = store.SaveConnection(context.Background(), Connection{URL: srv.URL, APIKey: "k"})
	_ = store.SaveSelections(context.Background(), []IndexerSelection{{ID: 20, Enabled: true, Interval: time.Hour}})

	c, cc := newTestCrawler(t, store, Config{})

	go c.start()
	defer close(c.stopped)

	waitStarts(t, cc, map[int]int{20: 1})

	c.triggerChan <- 20
	c.triggerChan <- 999 // not running: ignored

	waitStarts(t, cc, map[int]int{20: 2})
}
