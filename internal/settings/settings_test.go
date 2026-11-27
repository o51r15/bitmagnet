package settings

import (
	"context"
	"encoding/json"
	"errors"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/config"
	"github.com/bitmagnet-io/bitmagnet/internal/config/configresolver"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"github.com/go-playground/validator/v10"
	"gorm.io/gorm"
)

type feed struct {
	Name     string
	Interval time.Duration
}

type section struct {
	Level    string        `desc:"log level" enum:"debug,info,warn"`
	Every    time.Duration `desc:"how often"`
	Key      string        `desc:"api key" secret:"true"`
	Feeds    []feed        `desc:"feeds" ui:"custom"`
	FromEnv  bool          `desc:"set by env"`
	Internal int
	Limit    int `desc:"limit" validate:"max=10"`
}

func newTestService(t *testing.T, yaml map[string]interface{}) (*Service, *pgtest.DB) {
	t.Helper()

	db := pgtest.New(t)
	val := validator.New()
	specs := []config.Spec{{Key: "sec", DefaultValue: section{Level: "warn", Every: time.Hour}}}
	resolvers := []configresolver.Resolver{
		configresolver.NewMap(map[string]interface{}{"sec": yaml}, val, configresolver.WithKey("/config.yml"), configresolver.WithPriority(10)),
		configresolver.NewEnv(map[string]string{"SEC_FROM_ENV": "true"}),
	}

	res, err := config.New(config.Params{Specs: specs, Resolvers: resolvers, Validate: val})
	if err != nil {
		t.Fatal(err)
	}

	return NewService(res.Resolved, specs, resolvers, val, lazy.New(func() (*gorm.DB, error) { return db.Gorm, nil })), db
}

func field(t *testing.T, tree Tree, path string) Field {
	t.Helper()

	for _, f := range tree.Fields {
		if f.Path == path {
			return f
		}
	}

	t.Fatalf("no field %s", path)

	return Field{}
}

func raw(v interface{}) json.RawMessage {
	b, _ := json.Marshal(v)
	return b
}

func TestTreeSourcesAndSecrets(t *testing.T) {
	s, _ := newTestService(t, map[string]interface{}{"every": "5m", "key": "s3cret"})

	tree, err := s.Tree(context.Background())
	if err != nil {
		t.Fatal(err)
	}

	if f := field(t, tree, "sec.every"); f.Source != SourceYAML || f.Value != "5m0s" || f.Type != "duration" {
		t.Errorf("every: %+v", f)
	}

	if f := field(t, tree, "sec.level"); f.Source != SourceDefault || f.Type != "enum" {
		t.Errorf("level: %+v", f)
	}

	if f := field(t, tree, "sec.key"); f.Value != nil || !f.HasValue || !f.Secret {
		t.Errorf("secret leaked or missing: %+v", f)
	}

	if f := field(t, tree, "sec.from_env"); !f.Locked || f.EnvVar != "SEC_FROM_ENV" {
		t.Errorf("env: %+v", f)
	}

	if f := field(t, tree, "sec.feeds"); f.Type != "custom" {
		t.Errorf("feeds: %+v", f)
	}

	for _, f := range tree.Fields {
		if f.Path == "sec.internal" {
			t.Error("field without desc must be hidden")
		}
	}

	if tree.YAMLKeyCount != 2 {
		t.Errorf("yamlKeyCount = %d", tree.YAMLKeyCount)
	}
}

func TestApplyRejections(t *testing.T) {
	s, _ := newTestService(t, nil)
	ctx := context.Background()

	cases := map[string]Change{
		"unknown":    {Set: map[string]json.RawMessage{"sec.nope": raw(1)}},
		"hidden":     {Set: map[string]json.RawMessage{"sec.internal": raw(1)}},
		"enum":       {Set: map[string]json.RawMessage{"sec.level": raw("loud")}},
		"bad value":  {Set: map[string]json.RawMessage{"sec.every": raw("soon")}},
		"validation": {Set: map[string]json.RawMessage{"sec.limit": raw(99)}},
	}

	for name, ch := range cases {
		var verr *ValidationError
		if _, err := s.Apply(ctx, ch); !errors.As(err, &verr) || verr.Locked {
			t.Errorf("%s: %v", name, err)
		}
	}

	var verr *ValidationError
	if _, err := s.Apply(ctx, Change{Set: map[string]json.RawMessage{"sec.from_env": raw(false)}}); !errors.As(err, &verr) || !verr.Locked {
		t.Errorf("env-locked should be a conflict: %v", err)
	}

	// Nothing was stored by any rejected request.
	rows, _ := s.storedRows(ctx)
	if len(rows) != 0 {
		t.Fatalf("rejected writes left rows: %v", rows)
	}
}

func TestApplyStoresResetsAndPending(t *testing.T) {
	s, _ := newTestService(t, nil)
	ctx := context.Background()

	changed, err := s.Apply(ctx, Change{Set: map[string]json.RawMessage{
		"sec.level": raw("info"), "sec.every": raw("30m"), "sec.key": raw("k1"),
		"sec.feeds": raw([]map[string]interface{}{{"name": "a", "interval": "15m"}}),
	}})
	if err != nil || len(changed) != 4 {
		t.Fatalf("apply: %v %v", changed, err)
	}

	tree, _ := s.Tree(ctx)
	if len(tree.RestartPending) != 4 || !field(t, tree, "sec.level").RestartPending {
		t.Errorf("pending: %v", tree.RestartPending)
	}

	// Blank secret keeps the stored key; clear removes it.
	if _, err := s.Apply(ctx, Change{Set: map[string]json.RawMessage{"sec.key": raw("")}}); err != nil {
		t.Fatal(err)
	}

	rows, _ := s.storedRows(ctx)
	if string(rows["config/sec.key"]) != `"k1"` {
		t.Errorf("blank secret changed the key: %s", rows["config/sec.key"])
	}

	if _, err := s.Apply(ctx, Change{Set: map[string]json.RawMessage{"sec.key": raw(map[string]bool{"clear": true})}, Reset: []string{"sec.every"}}); err != nil {
		t.Fatal(err)
	}

	rows, _ = s.storedRows(ctx)
	if _, ok := rows["config/sec.key"]; ok {
		t.Error("clear did not remove the secret")
	}

	if _, ok := rows["config/sec.every"]; ok {
		t.Error("reset did not remove the row")
	}
}

func TestImportYAML(t *testing.T) {
	s, _ := newTestService(t, map[string]interface{}{"every": "5m", "level": "info"})
	ctx := context.Background()

	n, err := s.ImportYAML(ctx)
	if err != nil || n != 2 {
		t.Fatalf("import: %d %v", n, err)
	}

	rows, _ := s.storedRows(ctx)
	if string(rows["config/sec.every"]) != `"5m0s"` || string(rows["config/sec.level"]) != `"info"` {
		t.Fatalf("rows: %v", rows)
	}
}
