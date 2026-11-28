-- +goose Up
-- +goose StatementBegin

-- Torrents waiting for a metadata lookup (TMDB and later other agents), kept
-- once per info hash however many sources it came from. Database imports fill
-- it after name-only classification; a slow worker drains it so bulk imports
-- never flood an outside API. Deleting a torrent removes its row.
CREATE TABLE metadata_backlog (
    info_hash       bytea       PRIMARY KEY REFERENCES torrents (info_hash) ON DELETE CASCADE,
    content_type    text,
    reason          text        NOT NULL,
    state           text        NOT NULL DEFAULT 'waiting',
    attempts        integer     NOT NULL DEFAULT 0,
    added_at        timestamptz NOT NULL DEFAULT now(),
    next_attempt_at timestamptz NOT NULL DEFAULT now(),
    last_attempt_at timestamptz,
    CONSTRAINT metadata_backlog_state_check CHECK (state IN ('waiting', 'no_match'))
);

CREATE INDEX metadata_backlog_due_idx ON metadata_backlog (next_attempt_at) WHERE state = 'waiting';

-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin

DROP TABLE IF EXISTS metadata_backlog;

-- +goose StatementEnd
