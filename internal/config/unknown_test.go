package config_test

import (
	"reflect"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/config"
	"github.com/bitmagnet-io/bitmagnet/internal/config/configresolver"
	"github.com/go-playground/validator/v10"
)

type unkInner struct {
	Port int
	Tags map[string]string
}

type unkSection struct {
	Enabled bool
	Inner   unkInner
	Items   []item
}

func TestUnknownKeysReported(t *testing.T) {
	yaml := configresolver.NewMap(map[string]interface{}{
		"sec": map[string]interface{}{
			"enabled": true,
			"enabeld": true, // typo of a sibling
			"inner": map[string]interface{}{
				"port": 1,
				"tags": map[string]interface{}{"free": "form"}, // map-typed leaf: children are fine
				"nope": map[string]interface{}{"deep": 1},      // report the shortest unknown prefix
			},
			"items": []interface{}{map[string]interface{}{"name": "a"}},
		},
		"zzz_unused": map[string]interface{}{"x": 1},
		"empty":      map[string]interface{}{},
	}, validator.New(), configresolver.WithKey("test.yml"))

	env := configresolver.NewEnv(map[string]string{"TOTALLY_UNRELATED": "1"})

	res, err := config.New(config.Params{
		Specs:     []config.Spec{{Key: "sec", DefaultValue: unkSection{}}},
		Resolvers: []configresolver.Resolver{yaml, env},
		Validate:  validator.New(),
	})
	if err != nil {
		t.Fatalf("config.New: %v", err)
	}

	want := []config.UnknownKey{
		{Path: "empty", Source: "test.yml"},
		{Path: "sec.enabeld", Source: "test.yml", Suggestion: "sec.enabled"},
		{Path: "sec.inner.nope", Source: "test.yml"},
		{Path: "zzz_unused", Source: "test.yml"},
	}

	if !reflect.DeepEqual(res.Resolved.UnknownKeys, want) {
		t.Fatalf("unknown keys:\n got %+v\nwant %+v", res.Resolved.UnknownKeys, want)
	}
}

func TestNoUnknownKeysForValidConfig(t *testing.T) {
	yaml := configresolver.NewMap(map[string]interface{}{
		"sec": map[string]interface{}{"enabled": true, "inner": map[string]interface{}{"port": 2}},
	}, validator.New())

	res, err := config.New(config.Params{
		Specs:     []config.Spec{{Key: "sec", DefaultValue: unkSection{}}},
		Resolvers: []configresolver.Resolver{yaml},
		Validate:  validator.New(),
	})
	if err != nil {
		t.Fatalf("config.New: %v", err)
	}

	if len(res.Resolved.UnknownKeys) != 0 {
		t.Fatalf("expected none, got %+v", res.Resolved.UnknownKeys)
	}
}
