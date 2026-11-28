-- +goose Up
-- +goose StatementBegin

-- History of database imports, so they can be reviewed and removed later.
CREATE TABLE import_jobs (
  id          text        PRIMARY KEY, -- also torrents_torrent_sources.import_id
  source      text        NOT NULL,    -- torrent_sources.key, "import-<name>"
  source_name text        NOT NULL,
  file_name   text        NOT NULL DEFAULT '',
  format      text        NOT NULL DEFAULT '',
  table_name  text        NOT NULL DEFAULT '',
  phase       text        NOT NULL,    -- importing, complete, failed, cancelled, removing, removed
  bytes_total bigint      NOT NULL DEFAULT 0,
  bytes_read  bigint      NOT NULL DEFAULT 0,
  imported    bigint      NOT NULL DEFAULT 0,
  merged      bigint      NOT NULL DEFAULT 0,
  failed      bigint      NOT NULL DEFAULT 0,
  skipped     bigint      NOT NULL DEFAULT 0,
  warning     text        NOT NULL DEFAULT '',
  error       text        NOT NULL DEFAULT '',
  removed     bigint      NOT NULL DEFAULT 0, -- torrents deleted by "remove"
  started_at  timestamptz NOT NULL DEFAULT now(),
  finished_at timestamptz
);

CREATE INDEX import_jobs_started_idx ON import_jobs (started_at DESC);

-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TABLE IF EXISTS import_jobs;
-- +goose StatementEnd
