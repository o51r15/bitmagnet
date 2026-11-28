package dhtnodes

import (
	"context"
	"time"
)

// Summary counts nodes for the health check and Overview.
type Summary struct {
	Total int
	// Active nodes are not paused.
	Active int
	// Online nodes are active and checked in within three heartbeats.
	Online int
}

const summaryTTL = 10 * time.Second

// Summary is cached for a few seconds; the health check asks often.
func (s *Store) Summary(ctx context.Context) (Summary, error) {
	s.mu.Lock()
	if time.Now().Before(s.summaryAt.Add(summaryTTL)) {
		sum := s.summary
		s.mu.Unlock()

		return sum, nil
	}
	s.mu.Unlock()

	nodes, err := s.List(ctx)
	if err != nil {
		return Summary{}, err
	}

	sum := summarize(nodes, time.Now())

	s.mu.Lock()
	s.summary, s.summaryAt = sum, time.Now()
	s.mu.Unlock()

	return sum, nil
}

func summarize(nodes []Node, now time.Time) Summary {
	var sum Summary

	for _, n := range nodes {
		sum.Total++

		if n.Paused {
			continue
		}

		sum.Active++

		if isOnline(n, now) {
			sum.Online++
		}
	}

	return sum
}

func isOnline(n Node, now time.Time) bool {
	return n.LastSeenAt != nil && now.Sub(*n.LastSeenAt) < 3*HeartbeatInterval
}
