package dbtrim

import (
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
)

// Before live_after the wizard's first trim only logs; after it, it deletes.
func TestTrimLiveAfter(t *testing.T) {
	t.Run("before: nothing deleted", func(t *testing.T) {
		db := pgtest.New(t).Gorm
		seed(t, db, standardFixture())

		cfg := baseConfig()
		cfg.LiveAfter = time.Now().Add(24 * time.Hour).Format(time.RFC3339)
		run(t, db, cfg)

		assertState(t, db, allLinks, allTorrents)
	})

	t.Run("after: trims as usual", func(t *testing.T) {
		db := pgtest.New(t).Gorm
		seed(t, db, standardFixture())

		cfg := baseConfig()
		cfg.LiveAfter = time.Now().Add(-time.Minute).Format(time.RFC3339)
		run(t, db, cfg)

		assertState(t, db, without(allLinks, "A-old-dead:dht"), without(allTorrents, "A-old-dead"))
	})

	t.Run("garbage value fails safe (dry)", func(t *testing.T) {
		db := pgtest.New(t).Gorm
		seed(t, db, standardFixture())

		cfg := baseConfig()
		cfg.LiveAfter = "tomorrow-ish"
		run(t, db, cfg)

		assertState(t, db, allLinks, allTorrents)
	})
}
