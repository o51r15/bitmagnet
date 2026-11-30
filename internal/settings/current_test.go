package settings

import (
	"context"
	"encoding/json"
	"strings"
	"testing"
)

// After a save the tree must show the saved value, not the startup one:
// the RSS page read the startup feed list and its next save wrote it back,
// dropping a feed added in between.
func TestTreeShowsSavedValuesNotStartup(t *testing.T) {
	s, _ := newTestService(t, map[string]interface{}{"every": "5m"})
	ctx := context.Background()

	feeds := []map[string]interface{}{{"name": "a", "interval": "30m"}, {"name": "foss", "interval": "15m"}}
	if _, err := s.Apply(ctx, Change{Set: map[string]json.RawMessage{
		"sec.every": raw("24h"), "sec.feeds": raw(feeds), "sec.level": raw("info"),
	}}); err != nil {
		t.Fatal(err)
	}

	tree, err := s.Tree(ctx)
	if err != nil {
		t.Fatal(err)
	}

	if f := field(t, tree, "sec.every"); f.Value != "24h0m0s" || f.Source != SourceDatabase {
		t.Errorf("every after save: %+v", f)
	}

	if f := field(t, tree, "sec.level"); f.Value != "info" || !f.RestartPending {
		t.Errorf("restart setting shows the saved value, marked pending: %+v", f)
	}

	got, _ := json.Marshal(field(t, tree, "sec.feeds").Value)
	if !strings.Contains(string(got), `"foss"`) || !strings.Contains(string(got), `"a"`) {
		t.Errorf("feeds after save should hold both feeds: %s", got)
	}

	// Reset falls back to config.yml again.
	if _, err := s.Apply(ctx, Change{Reset: []string{"sec.every"}}); err != nil {
		t.Fatal(err)
	}

	tree, _ = s.Tree(ctx)
	if f := field(t, tree, "sec.every"); f.Value != "5m0s" || f.Source != SourceYAML {
		t.Errorf("every after reset: %+v", f)
	}
}

// Importing config.yml must not overwrite a value saved in the UI since startup.
func TestImportYAMLKeepsValuesSavedSinceStartup(t *testing.T) {
	s, _ := newTestService(t, map[string]interface{}{"every": "5m", "level": "info"})
	ctx := context.Background()

	if _, err := s.Apply(ctx, Change{Set: map[string]json.RawMessage{"sec.every": raw("24h")}}); err != nil {
		t.Fatal(err)
	}

	n, err := s.ImportYAML(ctx)
	if err != nil || n != 1 {
		t.Fatalf("import: %d %v (only level should still come from config.yml)", n, err)
	}

	rows, _ := s.storedRows(ctx)
	if !strings.HasPrefix(string(rows["config/sec.every"]), `"24h`) {
		t.Errorf("import overwrote the saved value: %s", rows["config/sec.every"])
	}

	tree, _ := s.Tree(ctx)
	if tree.YAMLKeyCount != 0 {
		t.Errorf("nothing should be left to import, got %d", tree.YAMLKeyCount)
	}
}
