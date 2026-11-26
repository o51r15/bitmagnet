package pgtest_test

import (
	"context"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
)

func TestNewGivesMigratedIsolatedDatabase(t *testing.T) {
	a := pgtest.New(t)
	b := pgtest.New(t)

	if a.Name == b.Name {
		t.Fatalf("expected distinct databases, both were %s", a.Name)
	}

	ctx := context.Background()

	for _, db := range []*pgtest.DB{a, b} {
		var n int
		if err := db.Pool.QueryRow(ctx, `SELECT count(*) FROM torrents`).Scan(&n); err != nil {
			t.Fatalf("%s: torrents table missing after migration: %v", db.Name, err)
		}

		if n != 0 {
			t.Fatalf("%s: expected empty torrents table, got %d rows", db.Name, n)
		}
	}

	if _, err := a.Pool.Exec(ctx, `CREATE TABLE only_in_a (id int)`); err != nil {
		t.Fatal(err)
	}

	var exists bool
	if err := b.Pool.QueryRow(ctx, `SELECT to_regclass('only_in_a') IS NOT NULL`).Scan(&exists); err != nil {
		t.Fatal(err)
	}

	if exists {
		t.Fatal("databases are not isolated: table created in a is visible in b")
	}
}
