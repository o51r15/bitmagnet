package migrationssql_test

import (
	"context"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	migrationssql "github.com/bitmagnet-io/bitmagnet/migrations"
	goose "github.com/pressly/goose/v3"
)

// Existing installs (with torrents) are marked set up; fresh ones are not.
func TestMigration30SetupCompleted(t *testing.T) {
	ctx := context.Background()

	count := func(db *pgtest.DB) int {
		var n int
		if err := db.SQL.QueryRowContext(ctx,
			`SELECT count(*) FROM settings WHERE key = 'setup.completed' AND value = 'true'::jsonb`).Scan(&n); err != nil {
			t.Fatal(err)
		}

		return n
	}

	fresh := pgtest.New(t)
	if count(fresh) != 0 {
		t.Fatal("fresh install should see the wizard")
	}

	db := pgtest.New(t)
	goose.SetBaseFS(migrationssql.FS)

	if err := goose.SetDialect("postgres"); err != nil {
		t.Fatal(err)
	}

	if err := goose.DownToContext(ctx, db.SQL, ".", 29); err != nil {
		t.Fatal(err)
	}

	if _, err := db.SQL.ExecContext(ctx, `INSERT INTO torrents (info_hash, name, size, private, created_at, updated_at)
		VALUES ('\x0102030405060708090a0b0c0d0e0f1011121314', 'existing', 1, false, now(), now())`); err != nil {
		t.Fatal(err)
	}

	if err := goose.UpContext(ctx, db.SQL, "."); err != nil {
		t.Fatal(err)
	}

	if count(db) != 1 {
		t.Fatal("existing install should be marked set up")
	}
}
