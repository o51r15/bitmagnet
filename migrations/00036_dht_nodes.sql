-- +goose Up
-- +goose StatementBegin

-- Remote DHT nodes: crawlers on other machines that send what they find to
-- this install, which does all the writing. Only a hash of each node's token
-- is kept; the token itself is shown once, when it is made.
CREATE TABLE IF NOT EXISTS dht_nodes (
    id            serial PRIMARY KEY,
    name          text NOT NULL,
    token_hash    bytea NOT NULL UNIQUE,
    token_hint    text NOT NULL DEFAULT '',
    paused        boolean NOT NULL DEFAULT false,
    -- crawl speed for this node; NULL follows the main's dht_crawler.scaling_factor
    scaling_factor integer CHECK (scaling_factor IS NULL OR scaling_factor BETWEEN 1 AND 100),
    version       text NOT NULL DEFAULT '',
    last_address  text NOT NULL DEFAULT '',
    last_seen_at  timestamptz,
    stats         jsonb NOT NULL DEFAULT '{}'::jsonb,
    torrents_total bigint NOT NULL DEFAULT 0,
    scrapes_total  bigint NOT NULL DEFAULT 0,
    created_at    timestamptz NOT NULL DEFAULT now(),
    updated_at    timestamptz NOT NULL DEFAULT now()
);

-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TABLE IF EXISTS dht_nodes;
-- +goose StatementEnd
