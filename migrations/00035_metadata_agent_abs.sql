-- +goose Up
-- +goose StatementBegin

-- Audiobookshelf-format metadata providers (ebooks and audiobooks).
ALTER TABLE metadata_agents DROP CONSTRAINT IF EXISTS metadata_agents_kind_check;
ALTER TABLE metadata_agents ADD CONSTRAINT metadata_agents_kind_check CHECK (kind IN ('tmdb', 'plex', 'abs'));

-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DELETE FROM metadata_agents WHERE kind = 'abs';
ALTER TABLE metadata_agents DROP CONSTRAINT IF EXISTS metadata_agents_kind_check;
ALTER TABLE metadata_agents ADD CONSTRAINT metadata_agents_kind_check CHECK (kind IN ('tmdb', 'plex'));
-- +goose StatementEnd
