package dhtcrawlerhealthcheck

import (
	"context"
	"errors"
	"fmt"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/concurrency"
	"github.com/bitmagnet-io/bitmagnet/internal/dhtnodes"
	"github.com/bitmagnet-io/bitmagnet/internal/health"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol/dht/server"
)

// NodeSummary reports remote DHT nodes; nil when there are none to ask about.
type NodeSummary func(ctx context.Context) (dhtnodes.Summary, error)

// NewCheck is the "dht" health check. It is active when this install crawls
// the DHT or has DHT nodes that are not paused. The local crawler must have
// heard from the DHT within the last minute; with nodes, at least one must be
// online.
func NewCheck(
	dhtCrawlerActive *concurrency.AtomicValue[bool],
	lastResponses *concurrency.AtomicValue[server.LastResponses],
	nodes NodeSummary,
) health.Check {
	activeNodes := func(ctx context.Context) (dhtnodes.Summary, bool) {
		if nodes == nil {
			return dhtnodes.Summary{}, false
		}

		s, err := nodes(ctx)
		if err != nil {
			return dhtnodes.Summary{}, false
		}

		return s, s.Active > 0
	}

	return health.Check{
		Name: "dht",
		IsActive: func() bool {
			if dhtCrawlerActive.Get() {
				return true
			}

			ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
			defer cancel()

			_, ok := activeNodes(ctx)

			return ok
		},
		Timeout: 5 * time.Second,
		Check: func(ctx context.Context) error {
			if dhtCrawlerActive.Get() {
				if err := localCheck(lastResponses.Get(), time.Now()); err != nil {
					return err
				}
			}

			if s, ok := activeNodes(ctx); ok && s.Online == 0 {
				return fmt.Errorf("none of the %d DHT nodes is online", s.Active)
			}

			return nil
		},
	}
}

func localCheck(lr server.LastResponses, now time.Time) error {
	if lr.StartTime.IsZero() {
		return nil
	}

	if lr.LastSuccess.IsZero() {
		if now.Sub(lr.StartTime) < 30*time.Second {
			return nil
		}

		return errors.New("no response within 30 seconds")
	}

	if now.Sub(lr.LastSuccess) > time.Minute {
		return errors.New("no successful responses within last minute")
	}

	return nil
}
