-- +goose Up
-- +goose StatementBegin

-- The title a backlog torrent will be looked up under (content type plus the
-- normalised title parsed from its name), filled in by the backlog worker.
-- Rounds take torrents in title order, so every torrent of one show or book
-- comes up together and the title is asked about once, not once per torrent.
ALTER TABLE metadata_backlog ADD COLUMN IF NOT EXISTS title_key text;

CREATE INDEX IF NOT EXISTS metadata_backlog_due_by_title
    ON metadata_backlog (title_key, next_attempt_at)
    WHERE state = 'waiting';

CREATE INDEX IF NOT EXISTS metadata_backlog_unkeyed
    ON metadata_backlog (added_at)
    WHERE title_key IS NULL;

-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP INDEX IF EXISTS metadata_backlog_unkeyed;
DROP INDEX IF EXISTS metadata_backlog_due_by_title;
ALTER TABLE metadata_backlog DROP COLUMN IF EXISTS title_key;
-- +goose StatementEnd
