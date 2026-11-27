-- +goose Up
-- +goose StatementBegin

-- Generic key/value settings written from the web UI (Phase 2 builds on this).
CREATE TABLE IF NOT EXISTS settings (
    key        TEXT        PRIMARY KEY,
    value      JSONB       NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Per-indexer selection and status for the Prowlarr page. Existing rows keep
-- their last_seen_publish_date high-water mark; they start unselected until the
-- user saves a selection or imports the config.yml list.
ALTER TABLE prowlarr_indexer_state
    ADD COLUMN IF NOT EXISTS enabled       BOOLEAN     NOT NULL DEFAULT false,
    ADD COLUMN IF NOT EXISTS name          TEXT,
    ADD COLUMN IF NOT EXISTS interval_secs INTEGER     NOT NULL DEFAULT 3600,
    ADD COLUMN IF NOT EXISTS categories    INTEGER[]   NOT NULL DEFAULT '{}',
    ADD COLUMN IF NOT EXISTS compat_status TEXT        NOT NULL DEFAULT 'untested',
    ADD COLUMN IF NOT EXISTS compat_reason TEXT,
    ADD COLUMN IF NOT EXISTS tested_at     TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS last_crawl_at TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS last_imported INTEGER,
    ADD COLUMN IF NOT EXISTS last_error    TEXT;

-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin

ALTER TABLE prowlarr_indexer_state
    DROP COLUMN IF EXISTS enabled,
    DROP COLUMN IF EXISTS name,
    DROP COLUMN IF EXISTS interval_secs,
    DROP COLUMN IF EXISTS categories,
    DROP COLUMN IF EXISTS compat_status,
    DROP COLUMN IF EXISTS compat_reason,
    DROP COLUMN IF EXISTS tested_at,
    DROP COLUMN IF EXISTS last_crawl_at,
    DROP COLUMN IF EXISTS last_imported,
    DROP COLUMN IF EXISTS last_error;

DROP TABLE IF EXISTS settings;

-- +goose StatementEnd
