-- +goose Up
-- +goose StatementBegin

-- Installs that already have torrents never see the first-run wizard.
INSERT INTO settings (key, value, updated_at)
SELECT 'setup.completed', 'true'::jsonb, now()
WHERE EXISTS (SELECT 1 FROM torrents LIMIT 1)
ON CONFLICT (key) DO NOTHING;

-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin

-- Leave setup.completed alone: deleting it would show the wizard to users
-- whose installs were set up after this migration.

-- +goose StatementEnd
