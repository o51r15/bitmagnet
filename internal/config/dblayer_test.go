package config_test

import (
	"encoding/json"
	"errors"
	"strings"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/config"
	"github.com/bitmagnet-io/bitmagnet/internal/config/configresolver"
	"github.com/go-playground/validator/v10"
)

type fakeLoader struct {
	rows map[string]json.RawMessage
	err  error
}

func (f fakeLoader) Load(interface{}) (map[string]json.RawMessage, error) { return f.rows, f.err }

type pgStub struct{ Host string }

type layered struct {
	Enabled bool
	Every   time.Duration
	Tags    []string
	Items   []item
	Name    string
}

func resolveLayered(t *testing.T, loader config.SettingsLoader, yaml map[string]interface{}, env map[string]string) (layered, error) {
	t.Helper()

	val := validator.New()
	res, err := config.New(config.Params{
		Specs: []config.Spec{
			{Key: "postgres", DefaultValue: pgStub{}},
			{Key: "sec", DefaultValue: layered{Name: "default", Every: time.Hour}},
		},
		Resolvers: []configresolver.Resolver{
			configresolver.NewMap(yaml, val, configresolver.WithPriority(10)),
			configresolver.NewEnv(env, configresolver.WithPriority(0)),
		},
		Validate: val,
		Loader:   loader,
	})
	if err != nil {
		return layered{}, err
	}

	return res.Resolved.NodeMap["sec"].Value.(layered), nil
}

func rows(kv map[string]string) map[string]json.RawMessage {
	out := map[string]json.RawMessage{}
	for k, v := range kv {
		out[configresolver.DBKeyPrefix+k] = json.RawMessage(v)
	}

	return out
}

func TestDBLayerPrecedence(t *testing.T) {
	yaml := map[string]interface{}{"sec": map[string]interface{}{
		"enabled": false, "every": "5m", "tags": []interface{}{"yaml"}, "name": "yaml",
		"items": []interface{}{map[string]interface{}{"name": "from-yaml"}},
	}}
	db := fakeLoader{rows: rows(map[string]string{
		"sec.enabled": `true`, "sec.every": `"30m"`, "sec.tags": `["db1","db2"]`,
		"sec.items": `[{"name":"from-db","interval":"2h"}]`,
	})}
	env := map[string]string{"SEC_TAGS": "env"}

	got, err := resolveLayered(t, db, yaml, env)
	if err != nil {
		t.Fatal(err)
	}

	if !got.Enabled || got.Every != 30*time.Minute {
		t.Errorf("db should beat yaml: %+v", got)
	}

	if len(got.Tags) != 1 || got.Tags[0] != "env" {
		t.Errorf("env should beat db: %v", got.Tags)
	}

	if len(got.Items) != 1 || got.Items[0].Name != "from-db" || got.Items[0].Interval != 2*time.Hour {
		t.Errorf("struct slice from db: %+v", got.Items)
	}

	if got.Name != "yaml" {
		t.Errorf("yaml should apply where db is silent: %q", got.Name)
	}

	// Nothing stored and nothing in yaml: the default.
	got, _ = resolveLayered(t, fakeLoader{}, map[string]interface{}{}, nil)
	if got.Name != "default" || got.Every != time.Hour {
		t.Errorf("defaults: %+v", got)
	}
}

func TestDBLayerFailures(t *testing.T) {
	cases := map[string]config.SettingsLoader{
		"bad type":     fakeLoader{rows: rows(map[string]string{"sec.every": `"soon"`})},
		"invalid json": fakeLoader{rows: rows(map[string]string{"sec.name": `{`})},
		"loader error": fakeLoader{err: errors.New("cannot read settings from the database: refused")},
	}

	for name, loader := range cases {
		_, err := resolveLayered(t, loader, map[string]interface{}{}, nil)
		if err == nil {
			t.Errorf("%s: expected startup to fail", name)
			continue
		}

		if name == "bad type" && !strings.Contains(err.Error(), "web UI") {
			t.Errorf("%s: error should point at saved settings: %v", name, err)
		}
	}
}
