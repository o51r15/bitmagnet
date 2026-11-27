package setup

import (
	"context"
	"encoding/json"
	"errors"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/prowlarr"
	"github.com/bitmagnet-io/bitmagnet/internal/settings"
)

type memStore map[string]json.RawMessage

func (m memStore) Get(_ context.Context, k string) (json.RawMessage, bool, error) {
	v, ok := m[k]
	return v, ok, nil
}

func (m memStore) Put(_ context.Context, k string, v json.RawMessage) error {
	m[k] = v
	return nil
}

type fakeSettings struct {
	fields  []settings.Field
	locked  map[string]bool
	applied settings.Change
}

func (f *fakeSettings) Tree(context.Context) (settings.Tree, error) {
	return settings.Tree{Fields: f.fields}, nil
}

func (f *fakeSettings) ApplyInternal(_ context.Context, ch settings.Change) ([]string, error) {
	f.applied = ch
	out := []string{}

	for p := range ch.Set {
		out = append(out, p)
	}

	return out, nil
}

func (f *fakeSettings) IsLocked(p string) bool { return f.locked[p] }

type fakeProwlarr struct {
	origin     prowlarr.Origin
	registered bool
}

func (f fakeProwlarr) ConnectionInfo(context.Context) (prowlarr.ConnectionInfo, error) {
	return prowlarr.ConnectionInfo{Origin: f.origin}, nil
}

func (f fakeProwlarr) Registered(context.Context) (bool, error) { return f.registered, nil }

func field(path, source string) settings.Field { return settings.Field{Path: path, Source: source} }

func TestStatusFromRealState(t *testing.T) {
	st := &fakeSettings{fields: []settings.Field{
		field("tmdb.api_key", settings.SourceDefault),
		field("db_trim.enabled", settings.SourceDatabase),
		field("storage_guard.max_database_size", settings.SourceDefault),
	}}
	store := memStore{}
	s := NewService(store, st, nil, fakeProwlarr{origin: prowlarr.OriginDB, registered: false}, nil)

	if err := s.Skip(context.Background(), "tmdb"); err != nil {
		t.Fatal(err)
	}

	got, err := s.Status(context.Background())
	if err != nil {
		t.Fatal(err)
	}

	want := map[string]StepState{
		"password": StepTodo, "tmdb": StepSkipped, "mode": StepDone, "prowlarr": StepDone, "arr": StepTodo,
	}
	for k, v := range want {
		if got.Steps[k] != v {
			t.Errorf("%s = %s, want %s", k, got.Steps[k], v)
		}
	}

	if got.Completed {
		t.Error("not completed yet")
	}

	// A skipped step that is later done shows as done.
	st.fields[0].Source = settings.SourceDatabase

	got, _ = s.Status(context.Background())
	if got.Steps["tmdb"] != StepDone {
		t.Errorf("tmdb after saving a key = %s", got.Steps["tmdb"])
	}

	if err := s.Complete(context.Background()); err != nil {
		t.Fatal(err)
	}

	if got, _ = s.Status(context.Background()); !got.Completed {
		t.Error("complete did not stick")
	}

	if err := s.Skip(context.Background(), "nonsense"); !errors.Is(err, ErrUnknownStep) {
		t.Errorf("unknown step: %v", err)
	}
}

func TestApplyModeRecent(t *testing.T) {
	st := &fakeSettings{locked: map[string]bool{"db_trim.protect_imported_sources": true}}
	s := NewService(memStore{}, st, nil, nil, nil)
	now := time.Date(2026, 11, 27, 12, 0, 0, 0, time.UTC)
	s.now = func() time.Time { return now }

	res, err := s.ApplyMode(context.Background(), ModeRequest{Mode: "recent", MaxDatabaseSize: "100GB", DHTDays: 90})
	if err != nil {
		t.Fatal(err)
	}

	if len(res.Skipped) != 1 || res.Skipped[0] != "db_trim.protect_imported_sources" {
		t.Errorf("env-locked keys must be skipped and reported: %v", res.Skipped)
	}

	set := st.applied.Set
	if _, ok := set["db_trim.protect_imported_sources"]; ok {
		t.Error("locked key was sent")
	}

	expect := map[string]string{
		"db_trim.enabled":                  `true`,
		"db_trim.dry_run":                  `false`,
		"storage_guard.max_database_size":  `"100GB"`,
		"db_trim.live_after":               `"2026-11-28T12:00:00Z"`,
		"db_trim.protect_prowlarr_sources": `true`,
	}
	for k, v := range expect {
		if string(set[k]) != v {
			t.Errorf("%s = %s, want %s", k, set[k], v)
		}
	}

	var rules []map[string]interface{}
	if err := json.Unmarshal(set["db_trim.sources"], &rules); err != nil || len(rules) != 2 ||
		rules[0]["source"] != "dht" || rules[0]["max_age_days"] != float64(90) || rules[1]["source"] != "default" {
		t.Errorf("trim rules: %s", set["db_trim.sources"])
	}
}

func TestApplyModeKeepAndValidation(t *testing.T) {
	st := &fakeSettings{}
	s := NewService(memStore{}, st, nil, nil, nil)

	if _, err := s.ApplyMode(context.Background(), ModeRequest{Mode: "keep", MaxDatabaseSize: "0"}); err != nil {
		t.Fatal(err)
	}

	if string(st.applied.Set["db_trim.enabled"]) != "false" || st.applied.Set["db_trim.sources"] != nil {
		t.Errorf("keep mode: %v", st.applied.Set)
	}

	for _, bad := range []ModeRequest{
		{Mode: "hoard", MaxDatabaseSize: "0"},
		{Mode: "keep", MaxDatabaseSize: "lots"},
		{Mode: "recent", MaxDatabaseSize: "0", DHTDays: 0},
	} {
		if _, err := s.ApplyMode(context.Background(), bad); !errors.Is(err, ErrBadMode) {
			t.Errorf("%+v: %v", bad, err)
		}
	}
}
