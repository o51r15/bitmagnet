package settings

import (
	"context"
	"encoding/json"
	"errors"
	"slices"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/config"
	"github.com/bitmagnet-io/bitmagnet/internal/config/configresolver"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"github.com/bitmagnet-io/bitmagnet/internal/worker"
	"github.com/go-playground/validator/v10"
	"gorm.io/gorm"
)

// `worker run --keys` overrides workers.enabled, so the settings must show the
// real workers and refuse changes a restart would ignore.
func TestWorkersSetOnCommandLine(t *testing.T) {
	db := pgtest.New(t)
	val := validator.New()
	specs := []config.Spec{{Key: "workers", DefaultValue: worker.NewDefaultConfig()}}

	res, err := config.New(config.Params{Specs: specs, Resolvers: []configresolver.Resolver{configresolver.NewEnv(nil)}, Validate: val})
	if err != nil {
		t.Fatal(err)
	}

	s := NewService(res.Resolved, specs, nil, val, lazy.New(func() (*gorm.DB, error) { return db.Gorm, nil }))
	ctx := context.Background()

	t.Cleanup(worker.ClearCommandLine)
	worker.ClearCommandLine()

	tree, err := s.Tree(ctx)
	if err != nil {
		t.Fatal(err)
	}

	if f := field(t, tree, "workers.enabled"); f.Locked || f.Source != SourceDefault {
		t.Fatalf("without --keys: %+v", f)
	}

	worker.SetCommandLine([]string{"http_server", "queue_server"})

	tree, err = s.Tree(ctx)
	if err != nil {
		t.Fatal(err)
	}

	f := field(t, tree, "workers.enabled")
	keys, _ := f.Value.([]string)

	if !f.Locked || f.Source != SourceCommand || !slices.Equal(keys, []string{"http_server", "queue_server"}) {
		t.Fatalf("with --keys: %+v", f)
	}

	if !s.IsLocked("workers.enabled") {
		t.Error("IsLocked should report the command-line lock")
	}

	var verr *ValidationError
	_, err = s.Apply(ctx, Change{Set: map[string]json.RawMessage{"workers.enabled": raw([]string{"dht_crawler"})}})

	if !errors.As(err, &verr) || !verr.Locked {
		t.Fatalf("a change under --keys must be refused as locked: %v", err)
	}

	if rows, _ := s.storedRows(ctx); len(rows) != 0 {
		t.Fatalf("refused write was stored: %v", rows)
	}
}
