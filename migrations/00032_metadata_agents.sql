-- +goose Up
-- +goose StatementBegin

-- Metadata agents: the services that identify torrents, tried in order.
-- The first agent that recognises a torrent wins; lower agents only see what
-- the ones above them could not identify.
CREATE TABLE metadata_agents (
  id              serial PRIMARY KEY,
  kind            text        NOT NULL CHECK (kind IN ('tmdb', 'plex')),
  name            text        NOT NULL,
  url             text        NOT NULL DEFAULT '',
  token           text        NOT NULL DEFAULT '',
  -- key written to content.source for matches from this agent
  source          text        NOT NULL UNIQUE REFERENCES metadata_sources (key),
  content_types   text        NOT NULL DEFAULT 'movie,tv_show',
  enabled         boolean     NOT NULL DEFAULT true,
  position        integer     NOT NULL DEFAULT 0,
  rate_per_second integer     NOT NULL DEFAULT 5,
  daily_cap       integer     NOT NULL DEFAULT 0,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

INSERT INTO metadata_agents (kind, name, source, content_types, position, rate_per_second)
VALUES ('tmdb', 'TMDB', 'tmdb', 'movie,tv_show,xxx', 0, 20);

-- Requests made per agent per day, so a daily cap survives restarts.
CREATE TABLE metadata_agent_usage (
  agent_id integer NOT NULL REFERENCES metadata_agents ON DELETE CASCADE,
  day      date    NOT NULL,
  requests integer NOT NULL DEFAULT 0,
  lookups  integer NOT NULL DEFAULT 0,
  matches  integer NOT NULL DEFAULT 0,
  PRIMARY KEY (agent_id, day)
);

-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TABLE IF EXISTS metadata_agent_usage;
DROP TABLE IF EXISTS metadata_agents;
-- +goose StatementEnd
