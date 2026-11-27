package auth

import (
	"context"
	"encoding/json"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"gorm.io/gorm"
)

// Rows in the settings table. They are not config values: they never appear in
// the settings tree and cannot be set from config.yml or env.
const (
	keyCredentials   = "auth.credentials"    // {"username": "...", "hash": "<bcrypt>"}
	keyAPIKey        = "auth.api_key"        // "<hex>"
	keySessionSecret = "auth.session_secret" // "<hex>"
	// keyTorznabConfig is the config value migration 00029 writes. On the first
	// boot after an upgrade config is resolved before migrations run, so the
	// service reads this row itself (see Service.torznabFromDB).
	keyTorznabConfig = "config/auth.require_torznab_key"
)

var allKeys = []string{keyCredentials, keyAPIKey, keySessionSecret, keyTorznabConfig}

type store interface {
	load(ctx context.Context) (map[string]json.RawMessage, error)
	// insertIfAbsent never overwrites, so two processes generating secrets at
	// once agree on whichever row landed first.
	insertIfAbsent(ctx context.Context, key string, value json.RawMessage) error
	put(ctx context.Context, key string, value json.RawMessage) error
}

type gormStore struct{ db lazy.Lazy[*gorm.DB] }

type row struct {
	Key   string
	Value string
}

func (s gormStore) load(ctx context.Context) (map[string]json.RawMessage, error) {
	d, err := s.db.Get()
	if err != nil {
		return nil, err
	}

	var rows []row
	if err := d.WithContext(ctx).Raw(`SELECT key, value::text AS value FROM settings WHERE key IN ?`, allKeys).
		Scan(&rows).Error; err != nil {
		return nil, err
	}

	out := make(map[string]json.RawMessage, len(rows))
	for _, r := range rows {
		out[r.Key] = json.RawMessage(r.Value)
	}

	return out, nil
}

func (s gormStore) insertIfAbsent(ctx context.Context, key string, value json.RawMessage) error {
	d, err := s.db.Get()
	if err != nil {
		return err
	}

	return d.WithContext(ctx).Exec(`INSERT INTO settings (key, value, updated_at) VALUES (?, ?::jsonb, now())
ON CONFLICT (key) DO NOTHING`, key, string(value)).Error
}

func (s gormStore) put(ctx context.Context, key string, value json.RawMessage) error {
	d, err := s.db.Get()
	if err != nil {
		return err
	}

	return d.WithContext(ctx).Exec(`INSERT INTO settings (key, value, updated_at) VALUES (?, ?::jsonb, now())
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`, key, string(value)).Error
}
