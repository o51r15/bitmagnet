package migrationssql_test

import (
	"context"
	"database/sql"
	"errors"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	migrationssql "github.com/bitmagnet-io/bitmagnet/migrations"
	goose "github.com/pressly/goose/v3"
)

const torznabKey = `config/auth.require_torznab_key`

func torznabSetting(t *testing.T, db *sql.DB) (string, bool) {
	t.Helper()

	var v string

	err := db.QueryRowContext(context.Background(), `SELECT value::text FROM settings WHERE key = $1`, torznabKey).Scan(&v)
	if errors.Is(err, sql.ErrNoRows) {
		return "", false
	}

	if err != nil {
		t.Fatal(err)
	}

	return v, true
}

func rerun29(t *testing.T, db *sql.DB) {
	t.Helper()

	ctx := context.Background()
	goose.SetBaseFS(migrationssql.FS)

	if err := goose.SetDialect("postgres"); err != nil {
		t.Fatal(err)
	}

	if err := goose.DownToContext(ctx, db, ".", 28); err != nil {
		t.Fatalf("down to 28: %v", err)
	}

	if _, ok := torznabSetting(t, db); ok {
		t.Fatal("down should remove the setting")
	}
}

// A fresh install (no torrents) keeps the secure default: no override row.
func TestMigration29FreshInstallKeepsDefault(t *testing.T) {
	db := pgtest.New(t)

	if _, ok := torznabSetting(t, db.SQL); ok {
		t.Fatal("fresh install should not get an override")
	}
}

// An existing install (has torrents) gets enforcement off, and a value the user
// already saved is never overwritten.
func TestMigration29ExistingInstallStaysOpen(t *testing.T) {
	db := pgtest.New(t)
	ctx := context.Background()

	rerun29(t, db.SQL)

	if _, err := db.SQL.ExecContext(ctx, `INSERT INTO torrents (info_hash, name, size, private, created_at, updated_at)
		VALUES ('\x0102030405060708090a0b0c0d0e0f1011121314', 'existing', 1, false, now(), now())`); err != nil {
		t.Fatal(err)
	}

	if err := goose.UpContext(ctx, db.SQL, "."); err != nil {
		t.Fatalf("up: %v", err)
	}

	if v, ok := torznabSetting(t, db.SQL); !ok || v != "false" {
		t.Fatalf("existing install: got %q (present=%v), want false", v, ok)
	}

	// User turns it on, then the migration runs again (e.g. after a rollback).
	rerun29(t, db.SQL)

	if _, err := db.SQL.ExecContext(ctx, `INSERT INTO settings (key, value) VALUES ($1, 'true'::jsonb)`, torznabKey); err != nil {
		t.Fatal(err)
	}

	if err := goose.UpContext(ctx, db.SQL, "."); err != nil {
		t.Fatalf("up: %v", err)
	}

	if v, _ := torznabSetting(t, db.SQL); v != "true" {
		t.Fatalf("user value overwritten: %q", v)
	}
}
