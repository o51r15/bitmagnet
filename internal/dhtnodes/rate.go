package dhtnodes

import (
	"sync"
	"time"
)

// hourCounter counts events over the last hour in one-minute buckets. It
// lives in memory: after a restart of the main the figure builds up again.
type hourCounter struct {
	counts  [60]int
	minutes [60]int64
}

func (h *hourCounter) add(n int, now time.Time) {
	m := now.Unix() / 60
	i := m % 60

	if h.minutes[i] != m {
		h.minutes[i], h.counts[i] = m, 0
	}

	h.counts[i] += n
}

func (h *hourCounter) sum(now time.Time) int {
	m := now.Unix() / 60
	total := 0

	for i := range h.counts {
		if m-h.minutes[i] < 60 {
			total += h.counts[i]
		}
	}

	return total
}

// nodeRates keeps torrents saved per node over the last hour.
type nodeRates struct {
	mu    sync.Mutex
	nodes map[int]*hourCounter
}

func (r *nodeRates) add(id, n int, now time.Time) {
	if n <= 0 {
		return
	}

	r.mu.Lock()
	defer r.mu.Unlock()

	if r.nodes == nil {
		r.nodes = map[int]*hourCounter{}
	}

	c, ok := r.nodes[id]
	if !ok {
		c = &hourCounter{}
		r.nodes[id] = c
	}

	c.add(n, now)
}

func (r *nodeRates) lastHour(id int, now time.Time) int {
	r.mu.Lock()
	defer r.mu.Unlock()

	if c, ok := r.nodes[id]; ok {
		return c.sum(now)
	}

	return 0
}

func (r *nodeRates) forget(id int) {
	r.mu.Lock()
	delete(r.nodes, id)
	r.mu.Unlock()
}
