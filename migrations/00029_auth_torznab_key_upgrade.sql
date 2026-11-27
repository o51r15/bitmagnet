-- +goose Up
-- +goose StatementBegin

-- Torznab key enforcement defaults to on, but an install that already has
-- torrents almost certainly has a Prowlarr indexer configured without a key.
-- Keep that working: enforcement starts off there until the user turns it on.
-- (Enforcement only ever applies once a login password has been set.)
INSERT INTO settings (key, value, updated_at)
SELECT 'config/auth.require_torznab_key', 'false'::jsonb, now()
WHERE EXISTS (SELECT 1 FROM torrents LIMIT 1)
ON CONFLICT (key) DO NOTHING;

-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin

DELETE FROM settings WHERE key = 'config/auth.require_torznab_key';

-- +goose StatementEnd
