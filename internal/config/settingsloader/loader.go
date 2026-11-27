// Package settingsloader reads settings saved from the web UI out of the
// settings table at startup, before the rest of the app is configured.
package settingsloader

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"slices"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/config/configresolver"
	"github.com/bitmagnet-io/bitmagnet/internal/database/postgres"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
)

const (
	connectAttempts = 6
	connectDelay    = 5 * time.Second
	undefinedTable  = "42P01"
)

// Loader implements config.SettingsLoader.
type Loader struct {
	// Strict makes an unreachable database a startup error. It is on for
	// `worker run`, so the app never runs on stale settings; CLI commands such
	// as `config show` keep working without a database.
	Strict bool
	// connect is replaceable in tests.
	connect func(ctx context.Context, dsn string) (*pgx.Conn, error)
	delay   time.Duration
}

func New() *Loader {
	return &Loader{Strict: isWorkerRun(os.Args), connect: pgx.Connect, delay: connectDelay}
}

func isWorkerRun(args []string) bool {
	i := slices.Index(args, "worker")
	return i >= 0 && i+1 < len(args) && args[i+1] == "run"
}

func (l *Loader) Load(postgresConfig interface{}) (map[string]json.RawMessage, error) {
	cfg, ok := postgresConfig.(postgres.Config)
	if !ok {
		return nil, fmt.Errorf("settings loader: unexpected postgres config type %T", postgresConfig)
	}

	conn, err := l.connectWithRetry(cfg.CreateDSN())
	if err != nil {
		if !l.Strict {
			fmt.Fprintf(os.Stderr, "warning: settings saved in the web UI are not applied: %v\n", err)
			return nil, nil
		}

		return nil, fmt.Errorf("cannot read settings from the database: %w", err)
	}

	defer conn.Close(context.Background())

	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()

	rows, err := conn.Query(ctx, `SELECT key, value::text FROM settings WHERE key LIKE $1`, configresolver.DBKeyPrefix+"%")
	if err != nil {
		var pgErr *pgconn.PgError
		if errors.As(err, &pgErr) && pgErr.Code == undefinedTable {
			return nil, nil // first boot: migrations have not created the table yet
		}

		return nil, fmt.Errorf("cannot read settings from the database: %w", err)
	}
	defer rows.Close()

	out := map[string]json.RawMessage{}

	for rows.Next() {
		var key, value string
		if err := rows.Scan(&key, &value); err != nil {
			return nil, err
		}

		out[key] = json.RawMessage(value)
	}

	return out, rows.Err()
}

func (l *Loader) connectWithRetry(dsn string) (*pgx.Conn, error) {
	var lastErr error

	for attempt := 1; attempt <= connectAttempts; attempt++ {
		ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		conn, err := l.connect(ctx, dsn)

		cancel()

		if err == nil {
			return conn, nil
		}

		lastErr = err

		if !l.Strict {
			break // CLI: one try is enough
		}

		if attempt < connectAttempts {
			time.Sleep(l.delay)
		}
	}

	return nil, lastErr
}
