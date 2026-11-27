package loops

import (
	"context"
	"slices"
	"sync"
	"testing"
	"time"
)

// recorder counts starts and stops per key.
type recorder struct {
	mu      sync.Mutex
	started map[string]int
	stopped map[string]int
	specs   map[string]int
}

func newRecorder() *recorder {
	return &recorder{started: map[string]int{}, stopped: map[string]int{}, specs: map[string]int{}}
}

func (r *recorder) run(ctx context.Context, key string, spec int) {
	r.mu.Lock()
	r.started[key]++
	r.specs[key] = spec
	r.mu.Unlock()

	<-ctx.Done()

	r.mu.Lock()
	r.stopped[key]++
	r.mu.Unlock()
}

func (r *recorder) counts(key string) (int, int) {
	r.mu.Lock()
	defer r.mu.Unlock()

	return r.started[key], r.stopped[key]
}

func eq(a, b int) bool { return a == b }

func waitFor(t *testing.T, cond func() bool) {
	t.Helper()

	deadline := time.Now().Add(2 * time.Second)
	for !cond() {
		if time.Now().After(deadline) {
			t.Fatal("condition not met in time")
		}

		time.Sleep(5 * time.Millisecond)
	}
}

func TestApplyStartsStopsAndRestarts(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	rec := newRecorder()
	s := New(rec.run, eq)

	s.Apply(ctx, map[string]int{"a": 1, "b": 1})
	waitFor(t, func() bool { a, _ := rec.counts("a"); b, _ := rec.counts("b"); return a == 1 && b == 1 })

	keys := s.Keys()
	slices.Sort(keys)

	if !slices.Equal(keys, []string{"a", "b"}) {
		t.Fatalf("keys = %v", keys)
	}

	// Same specs: nothing restarts.
	s.Apply(ctx, map[string]int{"a": 1, "b": 1})
	time.Sleep(20 * time.Millisecond)

	if a, _ := rec.counts("a"); a != 1 {
		t.Fatalf("a restarted without a change: %d starts", a)
	}

	// b removed, a changed, c added.
	s.Apply(ctx, map[string]int{"a": 2, "c": 1})
	waitFor(t, func() bool {
		aStart, aStop := rec.counts("a")
		_, bStop := rec.counts("b")
		c, _ := rec.counts("c")

		return aStart == 2 && aStop == 1 && bStop == 1 && c == 1
	})

	if spec, ok := s.Spec("a"); !ok || spec != 2 {
		t.Fatalf("a spec = %d, %v", spec, ok)
	}

	if _, ok := s.Spec("b"); ok {
		t.Fatal("b still running")
	}

	s.StopAll()

	if s.Len() != 0 {
		t.Fatalf("len after StopAll = %d", s.Len())
	}

	_, aStop := rec.counts("a")
	_, cStop := rec.counts("c")

	if aStop != 2 || cStop != 1 {
		t.Fatalf("StopAll did not wait: a stops %d, c stops %d", aStop, cStop)
	}
}

func TestCancellingParentStopsLoops(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	rec := newRecorder()
	s := New(rec.run, eq)

	s.Apply(ctx, map[string]int{"x": 1})
	waitFor(t, func() bool { n, _ := rec.counts("x"); return n == 1 })

	cancel()
	waitFor(t, func() bool { _, n := rec.counts("x"); return n == 1 })
}
