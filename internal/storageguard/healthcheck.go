package storageguard

import (
	"context"
	"errors"
	"fmt"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/health"
	"github.com/dustin/go-humanize"
)

// HealthCheck is "inactive" when the guard is off, "down" once the limit is
// reached (DHT ingestion paused) and "up" otherwise.
func HealthCheck(g *Guard) health.CheckerOption {
	return health.WithPeriodicCheck(time.Minute, time.Second*5, health.Check{
		Name:     "storage",
		Timeout:  time.Second * 5,
		IsActive: g.Enabled,
		Check: func(ctx context.Context) error {
			size, ok := g.Size()
			if !ok {
				g.MeasureNow(ctx)

				if size, ok = g.Size(); !ok {
					return errors.New("database size could not be measured yet")
				}
			}

			if size >= g.Limit() {
				return fmt.Errorf("database is %s, at or over the %s limit; new DHT torrents are paused",
					humanize.IBytes(size), humanize.IBytes(g.Limit()))
			}

			return nil
		},
	})
}
