-- +goose Up
-- +goose StatementBegin

-- Each torrent's published date per source, so a search filtered by source can
-- find the source's oldest and newest torrent at once and bound its date range
-- (see search.TorrentSourceCriteria). Kept by the triggers below.
CREATE TABLE IF NOT EXISTS torrent_source_published (
    source       text        NOT NULL,
    info_hash    bytea       NOT NULL,
    published_at timestamptz NOT NULL
);

INSERT INTO torrent_source_published (source, info_hash, published_at)
SELECT s.source, s.info_hash, max(c.published_at)
FROM torrents_torrent_sources s
JOIN torrent_contents c ON c.info_hash = s.info_hash
GROUP BY s.source, s.info_hash;

ALTER TABLE torrent_source_published ADD PRIMARY KEY (source, info_hash);

CREATE INDEX IF NOT EXISTS torrent_source_published_by_date
    ON torrent_source_published (source, published_at);

-- A torrent's content was written: its date applies to each of its sources.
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

DROP TRIGGER IF EXISTS torrent_contents_source_published_ins ON torrent_contents;
CREATE TRIGGER torrent_contents_source_published_ins
    AFTER INSERT ON torrent_contents
    FOR EACH ROW EXECUTE FUNCTION torrent_source_published_from_contents();

DROP TRIGGER IF EXISTS torrent_contents_source_published_upd ON torrent_contents;
CREATE TRIGGER torrent_contents_source_published_upd
    AFTER UPDATE OF published_at ON torrent_contents
    FOR EACH ROW WHEN (OLD.published_at IS DISTINCT FROM NEW.published_at)
    EXECUTE FUNCTION torrent_source_published_from_contents();

-- A torrent gained a source: the source gets the torrent's date, if it has content yet.
CREATE OR REPLACE FUNCTION torrent_source_published_from_source() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
    INSERT INTO torrent_source_published (source, info_hash, published_at)
    SELECT NEW.source, NEW.info_hash, max(c.published_at)
    FROM torrent_contents c
    WHERE c.info_hash = NEW.info_hash
    HAVING max(c.published_at) IS NOT NULL
    ON CONFLICT (source, info_hash) DO UPDATE SET published_at = EXCLUDED.published_at
    WHERE torrent_source_published.published_at IS DISTINCT FROM EXCLUDED.published_at;
    RETURN NULL;
END
$$;

DROP TRIGGER IF EXISTS torrents_torrent_sources_published_ins ON torrents_torrent_sources;
CREATE TRIGGER torrents_torrent_sources_published_ins
    AFTER INSERT ON torrents_torrent_sources
    FOR EACH ROW EXECUTE FUNCTION torrent_source_published_from_source();

-- A torrent lost a source (or was deleted): drop that date.
CREATE OR REPLACE FUNCTION torrent_source_published_drop() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
    DELETE FROM torrent_source_published
    WHERE source = OLD.source AND info_hash = OLD.info_hash;
    RETURN NULL;
END
$$;

DROP TRIGGER IF EXISTS torrents_torrent_sources_published_del ON torrents_torrent_sources;
CREATE TRIGGER torrents_torrent_sources_published_del
    AFTER DELETE ON torrents_torrent_sources
    FOR EACH ROW EXECUTE FUNCTION torrent_source_published_drop();

-- Statistics for every source, not just the 12 most common: otherwise the rest
-- share one guessed size (about 3,500 each), small sources look too costly to
-- count, and the source facet shows that guess instead of an exact count.
ALTER TABLE torrents_torrent_sources ALTER COLUMN source SET STATISTICS 10000;
ANALYZE torrents_torrent_sources (source);

-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TRIGGER IF EXISTS torrents_torrent_sources_published_del ON torrents_torrent_sources;
DROP TRIGGER IF EXISTS torrents_torrent_sources_published_ins ON torrents_torrent_sources;
DROP TRIGGER IF EXISTS torrent_contents_source_published_upd ON torrent_contents;
DROP TRIGGER IF EXISTS torrent_contents_source_published_ins ON torrent_contents;
DROP FUNCTION IF EXISTS torrent_source_published_drop();
DROP FUNCTION IF EXISTS torrent_source_published_from_source();
DROP FUNCTION IF EXISTS torrent_source_published_from_contents();
DROP TABLE IF EXISTS torrent_source_published;
ALTER TABLE torrents_torrent_sources ALTER COLUMN source SET STATISTICS -1;
-- +goose StatementEnd
