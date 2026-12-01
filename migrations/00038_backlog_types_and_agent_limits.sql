-- +goose Up
-- +goose StatementBegin

-- A separate daily call limit per metadata server for backfill (the lookup
-- backlog); daily_cap stays the limit for new torrents. 0 means no limit.
ALTER TABLE metadata_agents ADD COLUMN IF NOT EXISTS backlog_daily_cap integer NOT NULL DEFAULT 0;
ALTER TABLE metadata_agent_usage ADD COLUMN IF NOT EXISTS backlog_requests bigint NOT NULL DEFAULT 0;

-- How many backlog torrents share a title, so rounds can take the biggest
-- groups first (one lookup then covers the most torrents). Filled in by the
-- backlog worker; it is a snapshot, not kept exact as torrents leave.
ALTER TABLE metadata_backlog ADD COLUMN IF NOT EXISTS group_size integer;

DROP INDEX IF EXISTS metadata_backlog_due_by_title;

CREATE INDEX IF NOT EXISTS metadata_backlog_due_by_size
    ON metadata_backlog (group_size DESC NULLS LAST, title_key, next_attempt_at)
    WHERE state = 'waiting';

CREATE INDEX IF NOT EXISTS metadata_backlog_title
    ON metadata_backlog (title_key);

CREATE INDEX IF NOT EXISTS metadata_backlog_unsized
    ON metadata_backlog (title_key)
    WHERE group_size IS NULL AND title_key IS NOT NULL;

-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP INDEX IF EXISTS metadata_backlog_unsized;
DROP INDEX IF EXISTS metadata_backlog_title;
DROP INDEX IF EXISTS metadata_backlog_due_by_size;
CREATE INDEX IF NOT EXISTS metadata_backlog_due_by_title
    ON metadata_backlog (title_key, next_attempt_at)
    WHERE state = 'waiting';
ALTER TABLE metadata_backlog DROP COLUMN IF EXISTS group_size;
ALTER TABLE metadata_agent_usage DROP COLUMN IF EXISTS backlog_requests;
ALTER TABLE metadata_agents DROP COLUMN IF EXISTS backlog_daily_cap;
-- +goose StatementEnd
