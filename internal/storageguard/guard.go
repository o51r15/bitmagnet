// Package storageguard pauses DHT ingestion when the database grows past a
// configured size, so an unattended crawler cannot fill the disk.
package storageguard

import (
	"context"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/dustin/go-humanize"
	"go.uber.org/zap"
)

type Config struct {
	// MaxDatabaseSize stops new DHT torrents once the database reaches this
	// size, e.g. "200GB". "0" or empty disables the guard. Seed updates,
	// Prowlarr, RSS and imports are not affected.
	MaxDatabaseSize string `desc:"Pause new DHT torrents once the database reaches this size, e.g. 200GB (0 = off)" reload:"live"`
}

func NewDefaultConfig() Config {
	return Config{MaxDatabaseSize: "0"}
}

const (
	checkInterval = 5 * time.Minute
	warnFraction  = 0.9
)

// SizeFunc returns the current database size in bytes.
type SizeFunc func(ctx context.Context) (uint64, error)

// Guard caches the database size and whether it exceeds the limit. Its
// monitor starts on first use, so commands that never ingest never query.
type Guard struct {
	// limit in bytes; 0 = off. Changes live when the setting is saved.
	limit    atomic.Uint64
	sizeFn   SizeFunc
	logger   *zap.SugaredLogger
	interval time.Duration

	once     sync.Once
	size     atomic.Uint64
	measured atomic.Bool
	exceeded atomic.Bool
	warned   atomic.Bool

	// On-demand measurements for display when the guard itself is off.
	displayMu sync.Mutex
	displayAt time.Time
}

// ParseLimit parses a human size ("200GB", "1.5 TiB"). 0 means off.
func ParseLimit(s string) (uint64, error) {
	s = strings.TrimSpace(s)
	if s == "" || s == "0" {
		return 0, nil
	}

	return humanize.ParseBytes(s)
}

func New(cfg Config, sizeFn SizeFunc, logger *zap.SugaredLogger) *Guard {
	g := &Guard{sizeFn: sizeFn, logger: logger, interval: checkInterval}

	limit, err := ParseLimit(cfg.MaxDatabaseSize)
	if err != nil {
		// A bad value must not stop the app; run without a guard and say so.
		logger.Errorw("storage_guard.max_database_size is not a valid size; the storage guard is OFF",
			"value", cfg.MaxDatabaseSize, "error", err)
	}

	g.limit.Store(limit)

	return g
}

// SetConfig applies a new size limit without a restart. An invalid value
// keeps the current limit and is logged.
func (g *Guard) SetConfig(cfg Config) {
	limit, err := ParseLimit(cfg.MaxDatabaseSize)
	if err != nil {
		g.logger.Errorw("storage_guard.max_database_size is not a valid size; keeping the current limit",
			"value", cfg.MaxDatabaseSize, "error", err)

		return
	}

	g.limit.Store(limit)
	g.warned.Store(false)

	if limit == 0 {
		if g.exceeded.Swap(false) {
			g.logger.Warnw("storage guard: turned off; DHT ingestion resumed")
		}

		return
	}

	g.start()

	go g.measure(context.Background())
}

func (g *Guard) Enabled() bool { return g.limit.Load() > 0 }

func (g *Guard) Limit() uint64 { return g.limit.Load() }

// Size returns the last measured size and whether a measurement exists.
func (g *Guard) Size() (uint64, bool) {
	g.start()
	return g.size.Load(), g.measured.Load()
}

// DisplaySize returns the database size for status pages. With the guard on it
// is the monitor's latest value; with it off the size is measured on demand and
// cached for the check interval, so polling pages never hammer the database.
func (g *Guard) DisplaySize(ctx context.Context) (uint64, bool) {
	if g.Enabled() {
		return g.Size()
	}

	g.displayMu.Lock()
	defer g.displayMu.Unlock()

	if g.measured.Load() && time.Since(g.displayAt) < g.interval {
		return g.size.Load(), true
	}

	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()

	size, err := g.sizeFn(ctx)
	if err != nil {
		return g.size.Load(), g.measured.Load()
	}

	g.size.Store(size)
	g.measured.Store(true)
	g.displayAt = time.Now()

	return size, true
}

// Exceeded reports whether new DHT torrents should be skipped. It never
// blocks: until the first measurement completes it returns false.
func (g *Guard) Exceeded() bool {
	if !g.Enabled() {
		return false
	}

	g.start()

	return g.exceeded.Load()
}

func (g *Guard) start() {
	if !g.Enabled() {
		return
	}

	g.once.Do(func() {
		go func() {
			for {
				// The limit can be switched off and on again at runtime.
				if g.Enabled() {
					g.measure(context.Background())
				}

				time.Sleep(g.interval)
			}
		}()
	})
}

// MeasureNow takes a measurement immediately (used by the health check so
// its first result is not a stale "up").
func (g *Guard) MeasureNow(ctx context.Context) {
	if g.Enabled() {
		g.measure(ctx)
	}
}

func (g *Guard) measure(ctx context.Context) {
	ctx, cancel := context.WithTimeout(ctx, 30*time.Second)
	defer cancel()

	size, err := g.sizeFn(ctx)
	if err != nil {
		g.logger.Warnw("storage guard: could not measure database size", "error", err)
		return
	}

	g.size.Store(size)
	g.measured.Store(true)

	limit := g.limit.Load()
	if limit == 0 {
		return
	}

	over := size >= limit
	if was := g.exceeded.Swap(over); was != over {
		if over {
			g.logger.Warnw("storage guard: database reached its size limit; new DHT torrents are paused",
				"size", humanize.IBytes(size), "limit", humanize.IBytes(limit))
		} else {
			g.logger.Warnw("storage guard: database is below its size limit again; DHT ingestion resumed",
				"size", humanize.IBytes(size), "limit", humanize.IBytes(limit))
		}
	}

	near := float64(size) >= warnFraction*float64(limit)
	if g.warned.Swap(near) != near && near && !over {
		g.logger.Warnw("storage guard: database is above 90% of its size limit",
			"size", humanize.IBytes(size), "limit", humanize.IBytes(limit))
	}
}
