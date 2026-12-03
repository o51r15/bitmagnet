-- +goose Up
-- +goose StatementBegin

-- Write a torrent's per-source dates in source order. The importer writes
-- torrents_torrent_sources (whose trigger writes torrent_source_published) in
-- (info_hash, source) order; this trigger, fired by the processor writing
-- torrent_contents, wrote the same rows in whatever order the sources came
-- back, so the two could lock them in opposite orders and deadlock.
CREATE OR REPLACE FUNCTION torrent_source_published_from_contents() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
    INSERT INTO torrent_source_published (source, info_hash, published_at)
    SELECT s.source, NEW.info_hash, NEW.published_at
    FROM torrents_torrent_sources s
    WHERE s.info_hash = NEW.info_hash
    ORDER BY s.source
    ON CONFLICT (source, info_hash) DO UPDATE SET published_at = EXCLUDED.published_at
    WHERE torrent_source_published.published_at IS DISTINCT FROM EXCLUDED.published_at;
    RETURN NULL;
END
$$;

-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
CREATE OR REPLACE FUNCTION torrent_source_published_from_contents() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
    INSERT INTO torrent_source_published (source, info_hash, published_at)
    SELECT s.source, NEW.info_hash, NEW.published_at
    FROM torrents_torrent_sources s
    WHERE s.info_hash = NEW.info_hash
    ON CONFLICT (source, info_hash) DO UPDATE SET published_at = EXCLUDED.published_at
    WHERE torrent_source_published.published_at IS DISTINCT FROM EXCLUDED.published_at;
    RETURN NULL;
END
$$;
-- +goose StatementEnd
