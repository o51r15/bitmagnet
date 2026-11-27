package migrationssql_test

import (
	"context"
	"testing"

	migrationssql "github.com/bitmagnet-io/bitmagnet/migrations"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	goose "github.com/pressly/goose/v3"
)

// 00028 must be reversible and must keep the Prowlarr crawl high-water marks.
func TestMigration28DownUpKeepsHighWaterMarks(t *testing.T) {
	db := pgtest.New(t)
	ctx := context.Background()

	if _, err := db.SQL.ExecContext(ctx, `INSERT INTO prowlarr_indexer_state (indexer_id, last_seen_publish_date, enabled, name)
		VALUES (20, '2026-11-01T12:00:00Z', true, 'The Pirate Bay')`); err != nil {
		t.Fatal(err)
	}

	goose.SetBaseFS(migrationssql.FS)

	if err := goose.SetDialect("postgres"); err != nil {
		t.Fatal(err)
	}

	if err := goose.DownToContext(ctx, db.SQL, ".", 27); err != nil {
		t.Fatalf("down to 27: %v", err)
	}

	var settingsExists bool
	if err := db.SQL.QueryRowContext(ctx, `SELECT to_regclass('settings') IS NOT NULL`).Scan(&settingsExists); err != nil {
		t.Fatal(err)
	}

	if settingsExists {
		t.Fatal("settings table should be gone after down")
	}

	if err := goose.UpContext(ctx, db.SQL, "."); err != nil {
		t.Fatalf("up again: %v", err)
	}

	var (
		mark    string
		enabled bool
		status  string
		secs    int
	)

	if err := db.SQL.QueryRowContext(ctx, `SELECT last_seen_publish_date::text, enabled, compat_status, interval_secs
		FROM prowlarr_indexer_state WHERE indexer_id = 20`).Scan(&mark, &enabled, &status, &secs); err != nil {
		t.Fatal(err)
	}

	if mark[:10] != "2026-11-01" {
		t.Errorf("high-water mark lost: %s", mark)
	}

	// Columns re-added by the second Up get their defaults back.
	if enabled || status != "untested" || secs != 3600 {
		t.Errorf("unexpected defaults: enabled=%v status=%s secs=%d", enabled, status, secs)
	}
}
