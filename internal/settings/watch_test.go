package settings

import (
	"context"
	"encoding/json"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/config"
	"github.com/bitmagnet-io/bitmagnet/internal/config/configresolver"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"github.com/go-playground/validator/v10"
	"gorm.io/gorm"
)

type liveSection struct {
	Level string        `desc:"log level" enum:"debug,info,warn" reload:"live"`
	Every time.Duration `desc:"how often"`
}

func newWatchService(t *testing.T) *Service {
	t.Helper()

	db := pgtest.New(t)
	val := validator.New()
	specs := []config.Spec{{Key: "live", DefaultValue: liveSection{Level: "warn", Every: time.Hour}}}
	resolvers := []configresolver.Resolver{
		configresolver.NewMap(map[string]interface{}{}, val, configresolver.WithKey("/config.yml"), configresolver.WithPriority(10)),
	}

	res, err := config.New(config.Params{Specs: specs, Resolvers: resolvers, Validate: val})
	if err != nil {
		t.Fatal(err)
	}

	return NewService(res.Resolved, specs, resolvers, val, lazy.New(func() (*gorm.DB, error) { return db.Gorm, nil }))
}

func TestWatchDeliversLiveChanges(t *testing.T) {
	s := newWatchService(t)
	ctx := context.Background()

	cur, updates := Watch[liveSection](s, "live")
	if cur.Level != "warn" {
		t.Fatalf("current value = %+v", cur)
	}

	restart, err := s.Apply(ctx, Change{Set: map[string]json.RawMessage{"live.level": raw("info")}})
	if err != nil {
		t.Fatal(err)
	}

	if len(restart) != 0 {
		t.Fatalf("a live setting should not need a restart, got %v", restart)
	}

	select {
	case v := <-updates:
		if v.Level != "info" || v.Every != time.Hour {
			t.Fatalf("got %+v", v)
		}
	case <-time.After(time.Second):
		t.Fatal("no update within 1s")
	}

	// A restart-only setting produces no event and is reported.
	restart, err = s.Apply(ctx, Change{Set: map[string]json.RawMessage{"live.every": raw("2h")}})
	if err != nil {
		t.Fatal(err)
	}

	if len(restart) != 1 || restart[0] != "live.every" {
		t.Fatalf("restart = %v", restart)
	}

	select {
	case v := <-updates:
		t.Fatalf("unexpected event for a restart-only setting: %+v", v)
	case <-time.After(150 * time.Millisecond):
	}

	tree, err := s.Tree(ctx)
	if err != nil {
		t.Fatal(err)
	}

	if f := field(t, tree, "live.level"); !f.Live || f.RestartPending {
		t.Fatalf("live.level field = %+v", f)
	}

	if f := field(t, tree, "live.every"); f.Live || !f.RestartPending {
		t.Fatalf("live.every field = %+v", f)
	}

	// A later watcher starts from the newest value.
	later, _ := Watch[liveSection](s, "live")
	if later.Level != "info" {
		t.Fatalf("later watcher current = %+v", later)
	}
}
