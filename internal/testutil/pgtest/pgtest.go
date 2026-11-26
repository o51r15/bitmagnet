// Package pgtest gives tests a real, fully migrated Postgres database.
//
// Set BITMAGNET_TEST_DSN to a superuser DSN (database "postgres" or any other
// maintenance database). When it is unset, tests using this package are
// skipped, so `go test ./...` still passes on machines without Postgres.
//
// The first call in a test binary migrates a template database once; every
// test then gets its own database cloned from that template, and the clone is
// dropped when the test ends.
package pgtest

import (
	"context"
	"crypto/rand"
	"database/sql"
	"encoding/hex"
	"fmt"
	"net/url"
	"os"
	"sync"
	"testing"
	"time"

	migrationssql "github.com/bitmagnet-io/bitmagnet/migrations"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	_ "github.com/jackc/pgx/v5/stdlib" // registers the "pgx" database/sql driver
	goose "github.com/pressly/goose/v3"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
	gormlogger "gorm.io/gorm/logger"
)

const (
	envDSN       = "BITMAGNET_TEST_DSN"
	templateName = "bitmagnet_pgtest_template"
	// lockKey serializes template creation across concurrently running test binaries.
	lockKey = 7_302_026_112_601
)

// DB is one isolated test database.
type DB struct {
	Name string
	DSN  string
	Pool *pgxpool.Pool
	Gorm *gorm.DB
	SQL  *sql.DB
}

var (
	templateOnce sync.Once
	errTemplate  error
)

// New returns a fresh, migrated database for t, or skips t when
// BITMAGNET_TEST_DSN is not set.
func New(t *testing.T) *DB {
	t.Helper()

	adminDSN := os.Getenv(envDSN)
	if adminDSN == "" {
		t.Skipf("%s not set; skipping Postgres-backed test", envDSN)
	}

	templateOnce.Do(func() { errTemplate = ensureTemplate(adminDSN) })

	if errTemplate != nil {
		t.Fatalf("pgtest: preparing template database: %v", errTemplate)
	}

	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	name := "bitmagnet_pgtest_" + randomSuffix()

	admin, err := pgx.Connect(ctx, adminDSN)
	if err != nil {
		t.Fatalf("pgtest: connecting as admin: %v", err)
	}
	defer admin.Close(ctx)

	if _, err := admin.Exec(ctx,
		fmt.Sprintf(`CREATE DATABASE %s TEMPLATE %s`, pgx.Identifier{name}.Sanitize(),
			pgx.Identifier{templateName}.Sanitize())); err != nil {
		t.Fatalf("pgtest: creating %s: %v", name, err)
	}

	dsn, err := withDatabase(adminDSN, name)
	if err != nil {
		t.Fatalf("pgtest: %v", err)
	}

	db := &DB{Name: name, DSN: dsn}

	db.Pool, err = pgxpool.New(context.Background(), dsn)
	if err != nil {
		t.Fatalf("pgtest: opening pool: %v", err)
	}

	db.SQL, err = sql.Open("pgx", dsn)
	if err != nil {
		t.Fatalf("pgtest: opening sql.DB: %v", err)
	}

	db.Gorm, err = gorm.Open(postgres.New(postgres.Config{Conn: db.SQL}), &gorm.Config{
		Logger:               gormlogger.Default.LogMode(gormlogger.Silent),
		DisableAutomaticPing: true,
	})
	if err != nil {
		t.Fatalf("pgtest: opening gorm: %v", err)
	}

	t.Cleanup(func() {
		db.Pool.Close()
		_ = db.SQL.Close()

		cctx, ccancel := context.WithTimeout(context.Background(), 30*time.Second)
		defer ccancel()

		if c, cerr := pgx.Connect(cctx, adminDSN); cerr == nil {
			_, _ = c.Exec(cctx, fmt.Sprintf(`DROP DATABASE IF EXISTS %s WITH (FORCE)`,
				pgx.Identifier{name}.Sanitize()))
			_ = c.Close(cctx)
		}
	})

	return db
}

// ensureTemplate creates and migrates the template database, or brings an
// existing template up to the latest migration. Guarded by an advisory lock so
// parallel test binaries (one per package) do not race.
func ensureTemplate(adminDSN string) error {
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Minute)
	defer cancel()

	admin, err := pgx.Connect(ctx, adminDSN)
	if err != nil {
		return fmt.Errorf("connecting as admin: %w", err)
	}
	defer admin.Close(ctx)

	if _, err := admin.Exec(ctx, `SELECT pg_advisory_lock($1)`, lockKey); err != nil {
		return fmt.Errorf("taking template lock: %w", err)
	}

	defer func() { _, _ = admin.Exec(context.Background(), `SELECT pg_advisory_unlock($1)`, lockKey) }()

	var exists bool
	if err := admin.QueryRow(ctx,
		`SELECT EXISTS (SELECT 1 FROM pg_database WHERE datname = $1)`, templateName).Scan(&exists); err != nil {
		return fmt.Errorf("checking template: %w", err)
	}

	if !exists {
		if _, err := admin.Exec(ctx, fmt.Sprintf(`CREATE DATABASE %s`, pgx.Identifier{templateName}.Sanitize())); err != nil {
			return fmt.Errorf("creating template: %w", err)
		}
	}

	tplDSN, err := withDatabase(adminDSN, templateName)
	if err != nil {
		return err
	}

	tpl, err := sql.Open("pgx", tplDSN)
	if err != nil {
		return fmt.Errorf("opening template: %w", err)
	}

	goose.SetBaseFS(migrationssql.FS)
	goose.SetLogger(goose.NopLogger())

	if err := goose.SetDialect("postgres"); err != nil {
		_ = tpl.Close()
		return err
	}

	migrateErr := goose.UpContext(ctx, tpl, ".")
	_ = tpl.Close()

	if migrateErr != nil {
		return fmt.Errorf("migrating template: %w", migrateErr)
	}

	// No connections may remain on a database used as a template.
	_, _ = admin.Exec(ctx,
		`SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = $1 AND pid <> pg_backend_pid()`,
		templateName)

	return nil
}

func withDatabase(dsn, dbName string) (string, error) {
	u, err := url.Parse(dsn)
	if err != nil {
		return "", fmt.Errorf("parsing %s: %w", envDSN, err)
	}

	u.Path = "/" + dbName

	return u.String(), nil
}

func randomSuffix() string {
	b := make([]byte, 6)
	_, _ = rand.Read(b)

	return hex.EncodeToString(b)
}
