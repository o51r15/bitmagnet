-- +goose Up
-- +goose StatementBegin

-- Some providers (such as a ThePornDB provider) match release names
-- themselves and return a score. When trusted, bitmagnet takes the server's
-- confident match instead of comparing titles.
ALTER TABLE metadata_agents ADD COLUMN trust_server_score boolean NOT NULL DEFAULT false;

-- TMDB has almost no adult titles; leave adult torrents to agents made for them.
UPDATE metadata_agents SET content_types = 'movie,tv_show'
WHERE kind = 'tmdb' AND content_types = 'movie,tv_show,xxx';

-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
ALTER TABLE metadata_agents DROP COLUMN IF EXISTS trust_server_score;
-- +goose StatementEnd
