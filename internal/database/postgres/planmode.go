package postgres

import "github.com/jackc/pgx/v5/pgxpool"

// planCacheMode makes Postgres plan every statement with its actual
// parameter values. pgx prepares statements, and after a few runs Postgres may
// switch to one generic plan made without seeing the values. For "newest
// torrents from source X" that plan walks every torrent newest-first, checking
// each one's source: milliseconds for a large source, minutes for one with 50
// torrents (2026-11, 8.4M torrents). Planning with the values picks the right
// plan each time; the extra planning cost is a few milliseconds.
const planCacheMode = "force_custom_plan"

// poolConfig parses the DSN and sets plan_cache_mode on every connection,
// unless the DSN already sets it.
func poolConfig(dsn string) (*pgxpool.Config, error) {
	cfg, err := pgxpool.ParseConfig(dsn)
	if err != nil {
		return nil, err
	}

	if cfg.ConnConfig.RuntimeParams == nil {
		cfg.ConnConfig.RuntimeParams = map[string]string{}
	}

	if _, set := cfg.ConnConfig.RuntimeParams["plan_cache_mode"]; !set {
		cfg.ConnConfig.RuntimeParams["plan_cache_mode"] = planCacheMode
	}

	return cfg, nil
}
