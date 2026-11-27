package settingsloader

import (
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/database/postgres"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"github.com/jackc/pgx/v5"
)

func TestIsWorkerRun(t *testing.T) {
	cases := map[bool][][]string{
		true:  {{"bitmagnet", "worker", "run"}, {"/usr/bin/bitmagnet", "worker", "run", "--keys=http_server"}},
		false: {{"bitmagnet", "config", "show"}, {"bitmagnet", "worker", "list"}, {"bitmagnet"}},
	}

	for want, list := range cases {
		for _, args := range list {
			if got := isWorkerRun(args); got != want {
				t.Errorf("%v: %v, want %v", args, got, want)
			}
		}
	}
}

func TestLoadReadsOnlyConfigRows(t *testing.T) {
	db := pgtest.New(t)

	if err := db.Gorm.Exec(`INSERT INTO settings (key, value) VALUES
		('config/log.level', '"info"'), ('prowlarr.connection', '{"url":"x"}')`).Error; err != nil {
		t.Fatal(err)
	}

	l := &Loader{Strict: true, connect: pgx.Connect}

	got, err := l.Load(postgres.Config{DSN: db.DSN})
	if err != nil {
		t.Fatal(err)
	}

	if len(got) != 1 || string(got["config/log.level"]) != `"info"` {
		t.Fatalf("rows: %v", got)
	}
}

func TestLoadMissingTableIsFirstBoot(t *testing.T) {
	db := pgtest.New(t)

	if err := db.Gorm.Exec(`DROP TABLE settings`).Error; err != nil {
		t.Fatal(err)
	}

	got, err := (&Loader{Strict: true, connect: pgx.Connect}).Load(postgres.Config{DSN: db.DSN})
	if err != nil || len(got) != 0 {
		t.Fatalf("missing table should mean no settings: %v %v", got, err)
	}
}

func TestUnreachableDatabase(t *testing.T) {
	dead := postgres.Config{DSN: "postgres://postgres@127.0.0.1:1/x?connect_timeout=1"}

	if _, err := (&Loader{Strict: true, connect: pgx.Connect}).Load(dead); err == nil {
		t.Error("worker run must fail when settings cannot be read")
	}

	got, err := (&Loader{Strict: false, connect: pgx.Connect}).Load(dead)
	if err != nil || got != nil {
		t.Errorf("CLI commands continue without settings: %v %v", got, err)
	}
}
