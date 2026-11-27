// Package loops keeps one goroutine per key running to match a desired set.
//
// Callers describe what should run (key -> spec); Apply starts the missing
// loops, stops the ones no longer wanted and restarts any whose spec changed.
// It is used by the Prowlarr crawler (one loop per indexer) and the RSS
// poller (one loop per feed), so both pick up configuration changes without
// a restart.
package loops

import (
	"context"
	"sync"
)

type entry[S any] struct {
	cancel context.CancelFunc
	done   chan struct{}
	spec   S
}

// Set runs one goroutine per key.
type Set[K comparable, S any] struct {
	run   func(ctx context.Context, key K, spec S)
	equal func(a, b S) bool

	mu    sync.Mutex
	loops map[K]entry[S]
}

// New returns a Set that runs run(ctx, key, spec) for each desired key.
// equal decides whether a running loop's spec still matches; a loop whose
// spec changed is stopped and started again with the new spec.
func New[K comparable, S any](run func(ctx context.Context, key K, spec S), equal func(a, b S) bool) *Set[K, S] {
	return &Set[K, S]{run: run, equal: equal, loops: map[K]entry[S]{}}
}

// Apply makes the running loops match desired. Loops started here run under
// ctx: cancelling ctx stops them too.
func (s *Set[K, S]) Apply(ctx context.Context, desired map[K]S) {
	s.mu.Lock()
	defer s.mu.Unlock()

	for key, e := range s.loops {
		if spec, keep := desired[key]; !keep || !s.equal(spec, e.spec) {
			e.cancel()
			delete(s.loops, key)
		}
	}

	for key, spec := range desired {
		if _, running := s.loops[key]; running {
			continue
		}

		loopCtx, cancel := context.WithCancel(ctx)
		done := make(chan struct{})
		s.loops[key] = entry[S]{cancel: cancel, done: done, spec: spec}

		go func() {
			defer close(done)
			s.run(loopCtx, key, spec)
		}()
	}
}

// StopAll stops every loop and waits for them to return.
func (s *Set[K, S]) StopAll() {
	s.mu.Lock()

	dones := make([]chan struct{}, 0, len(s.loops))

	for key, e := range s.loops {
		e.cancel()
		dones = append(dones, e.done)
		delete(s.loops, key)
	}

	s.mu.Unlock()

	for _, d := range dones {
		<-d
	}
}

// Spec returns the spec a key's loop is running with.
func (s *Set[K, S]) Spec(key K) (S, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()

	e, ok := s.loops[key]

	return e.spec, ok
}

// Keys returns the keys with a running loop, in no particular order.
func (s *Set[K, S]) Keys() []K {
	s.mu.Lock()
	defer s.mu.Unlock()

	keys := make([]K, 0, len(s.loops))
	for k := range s.loops {
		keys = append(keys, k)
	}

	return keys
}

// Len returns the number of running loops.
func (s *Set[K, S]) Len() int {
	s.mu.Lock()
	defer s.mu.Unlock()

	return len(s.loops)
}
