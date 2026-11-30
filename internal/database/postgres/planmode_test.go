package postgres

import "testing"

func TestPoolConfigPlansWithActualValues(t *testing.T) {
	cfg, err := poolConfig("host=localhost user=postgres dbname=bitmagnet")
	if err != nil {
		t.Fatal(err)
	}

	if got := cfg.ConnConfig.RuntimeParams["plan_cache_mode"]; got != planCacheMode {
		t.Fatalf("plan_cache_mode = %q, want %q", got, planCacheMode)
	}
}

func TestPoolConfigKeepsADSNsOwnPlanMode(t *testing.T) {
	cfg, err := poolConfig("postgres://postgres@localhost/bitmagnet?plan_cache_mode=auto")
	if err != nil {
		t.Fatal(err)
	}

	if got := cfg.ConnConfig.RuntimeParams["plan_cache_mode"]; got != "auto" {
		t.Fatalf("a DSN's own plan_cache_mode must win, got %q", got)
	}
}
