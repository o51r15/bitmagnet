package config_test

import (
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/config"
	"github.com/bitmagnet-io/bitmagnet/internal/config/configresolver"
	"github.com/go-playground/validator/v10"
)

type item struct {
	Name     string
	Interval time.Duration
	IDs      []int
}

type section struct {
	Enabled bool
	Every   time.Duration
	Items   []item
}

func resolve(t *testing.T, resolvers ...configresolver.Resolver) section {
	t.Helper()

	res, err := config.New(config.Params{
		Specs:     []config.Spec{{Key: "sec", DefaultValue: section{Every: time.Hour}}},
		Resolvers: resolvers,
		Validate:  validator.New(),
	})
	if err != nil {
		t.Fatalf("config.New: %v", err)
	}

	v, ok := res.Resolved.NodeMap["sec"].Value.(section)
	if !ok {
		t.Fatalf("unexpected resolved type %T", res.Resolved.NodeMap["sec"].Value)
	}

	return v
}

// Regression test for e63ede6: duration strings inside a slice of structs
// (prowlarr.indexers[].interval, rss.feeds[].interval) were silently dropped.
func TestDurationsInsideStructSlicesDecode(t *testing.T) {
	yaml := map[string]interface{}{
		"sec": map[string]interface{}{
			"items": []interface{}{
				map[string]interface{}{"name": "a", "interval": "30m", "i_ds": []interface{}{1, 2}},
				map[string]interface{}{"name": "b", "interval": "2h"},
			},
		},
	}

	got := resolve(t, configresolver.NewMap(yaml, validator.New()))

	if len(got.Items) != 2 {
		t.Fatalf("expected 2 items, got %+v", got.Items)
	}

	if got.Items[0].Interval != 30*time.Minute || got.Items[1].Interval != 2*time.Hour {
		t.Fatalf("durations not decoded: %+v", got.Items)
	}

	if got.Every != time.Hour {
		t.Fatalf("default lost: %v", got.Every)
	}
}

func TestResolverPriorityEnvBeatsYaml(t *testing.T) {
	yaml := configresolver.NewMap(map[string]interface{}{
		"sec": map[string]interface{}{"enabled": false, "every": "5m"},
	}, validator.New(), configresolver.WithPriority(10))
	env := configresolver.NewEnv(map[string]string{"SEC_ENABLED": "true"}, configresolver.WithPriority(0))

	got := resolve(t, yaml, env)

	if !got.Enabled {
		t.Fatal("env (priority 0) should win over yaml (priority 10)")
	}

	if got.Every != 5*time.Minute {
		t.Fatalf("yaml value should still apply where env is silent, got %v", got.Every)
	}
}
