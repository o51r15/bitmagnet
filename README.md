# bitmagnet — Stability & Features Fork

**Self-hosted BitTorrent DHT crawler, indexer, and content classifier — hardened for stability and extended with Prowlarr, RSS, bulk import, and richer metadata.**

Crawls the BitTorrent DHT, classifies what it finds against TMDB, and gives you a searchable index with a web UI — with the upstream crash-and-lockup cycle fixed and a stack of new ingestion sources bolted on.

[![GitHub last commit](https://img.shields.io/github/last-commit/o51r15/bitmagnet)](https://github.com/o51r15/bitmagnet)
[![Docker Image](https://img.shields.io/badge/ghcr.io-bitmagnet%3Alatest-blue)](https://ghcr.io/o51r15/bitmagnet)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](https://github.com/o51r15/bitmagnet/blob/main/LICENSE)
[![Go 1.23+](https://img.shields.io/badge/go-1.23%2B-blue.svg)](https://go.dev/)

---

> **Community fork of [bitmagnet-io/bitmagnet](https://github.com/bitmagnet-io/bitmagnet), not affiliated with the upstream project.** It has diverged a lot from the original (see [Relationship to Upstream](#relationship-to-upstream)); please report problems in [this fork's issues](https://github.com/o51r15/bitmagnet/issues), not to the original project. Under active development; expect rough edges. Full documentation lives in the **[Wiki](https://github.com/o51r15/bitmagnet/wiki)**.

## What It Does

bitmagnet listens on the BitTorrent DHT network, collects info hashes, fetches their metadata, classifies the content against TMDB, and stores everything in Postgres behind a web UI and GraphQL API. It integrates with the Servarr stack as a Torznab indexer.

Upstream bitmagnet is alpha software that, under sustained load, tends to exhaust host resources and lock up the machine roughly every 24 hours. This fork's first job was to fix that — a queue index fix, DHT network recovery, a UDP connection cap, and queue backpressure all target documented crash paths. Beyond stability, it adds ingestion sources upstream doesn't have: Prowlarr crawling, RSS/Torznab feeds, bulk database dump import, and metadata agents: TMDB plus your own Plex-format metadata servers, in the order you choose.

## Features

- **Stability fixes** — queue index fix ([#496](https://github.com/bitmagnet-io/bitmagnet/issues/496)), DHT network recovery ([#359](https://github.com/bitmagnet-io/bitmagnet/issues/359)), UDP connection cap, queue backpressure, bootstrap node updates, BEP-47 padding exclusion, and a disk guardian script
- **Prowlarr integration** — connect from the Prowlarr page, test which indexers return usable info hashes, tick the ones to crawl; changes apply immediately. Crawls land in a persistent local index that survives indexer downtime, with per-indexer Crawl Now and seed count refresh
- **Bulk database import** — import existing torrent database dumps (RARBG, Pirate Bay, magnetico, and more) through the web UI: CSV, JSON, SQL dumps (MySQL, PostgreSQL, SQLite) and SQLite files, plain or gzip/bzip2. Upload once, preview sample rows, pick the table, import with progress, stop, and later remove an import without touching torrents found another way. Imported torrents are named straight away and looked up slowly in the background, so millions of rows never flood TMDB
- **RSS feed ingestion** — poll RSS and Torznab feeds on a per-feed schedule; a format-agnostic parser resolves an info hash from magnet links (hex or base32), Torznab/Newznab attributes, plain `info_hash` tags, ezRSS blocks, or a bare-hash GUID, and decodes non-UTF-8 feeds
- **Metadata agents** — TMDB plus any server that speaks the Plex metadata provider format (for example TheTVDB-Provider, or a ThePornDB provider for adult content) or the Audiobookshelf metadata provider format (Goodreads, Audible and similar, for ebooks and audiobooks), tried in an order you set; the first that recognises a torrent wins. Per-agent request rate, daily limit, test box, and "remove its data"
- **DB size management** — configurable per-source trim with Prowlarr protection, dry-run mode, and batch processing
- **Settings in the web UI** — every common option is on the Settings page with plain descriptions; RSS feeds, the log level, the database size limit and trim rules apply as soon as you save, others show "Restart required" and a one-click restart
- **Built-in log viewer and update notice** — the System page shows recent log lines (secrets masked) with a level filter and copy button, and says when a newer image is available
- **Remote DHT nodes** — crawl the DHT from other machines, behind a VPN or across Tailscale; nodes send what they find to the main install, which keeps the only database and does all the writing

## Quick Start

### Docker (recommended)

1. Save this as `docker-compose.yml` (the same file is in the repository root):

```yaml
services:
  bitmagnet:
    image: ghcr.io/o51r15/bitmagnet:latest
    container_name: bitmagnet
    restart: unless-stopped
    ports:
      - "3333:3333" # web UI, API, Torznab
      - "3334:3334/tcp" # DHT
      - "3334:3334/udp" # DHT
    environment:
      - POSTGRES_HOST=postgres
      - POSTGRES_PASSWORD=postgres # change both passwords together
      - TZ=UTC
      # - TMDB_API_KEY=                  # optional, free at themoviedb.org/settings/api
    depends_on:
      postgres:
        condition: service_healthy

  postgres:
    image: postgres:16-alpine
    container_name: bitmagnet-postgres
    restart: unless-stopped
    shm_size: 256m
    environment:
      - POSTGRES_PASSWORD=postgres
      - POSTGRES_DB=bitmagnet
      - TZ=UTC
    volumes:
      - /srv/bitmagnet/postgres:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      start_period: 20s
      interval: 10s
```

2. Start it:

```bash
docker compose up -d
```

3. Open **<http://localhost:3333>**. Torrents from the DHT start appearing within a few minutes.

No `config.yml` and no `command:` are needed: the image starts the web UI, queue, DHT crawler, and the Prowlarr, RSS and trim workers (which stay idle until configured). A tuned layout for an 8 GB host is in [`deploy/examples/8gb-host.yml`](deploy/examples/8gb-host.yml).

### From Source

```bash
git clone https://github.com/o51r15/bitmagnet.git
cd bitmagnet
docker compose up -d
```

For VPN-protected crawling, Prowlarr integration, or advanced Postgres tuning, see the [Wiki](https://github.com/o51r15/bitmagnet/wiki).

## Configuration

See the [Wiki](https://github.com/o51r15/bitmagnet/wiki) for all options. Key settings:

| Setting                            | Default   | Description                                                                                                                                               |
| ---------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dht_crawler.scaling_factor`       | `1`       | Pipeline concurrency multiplier; raise on capable hardware                                                                                                |
| `dht_crawler.save_files_threshold` | `50`      | Max files saved per torrent, limits DB write storms                                                                                                       |
| `dht_crawler.rescrape_threshold`   | `720h`    | Age before a torrent's seeder/leecher counts are refreshed                                                                                                |
| `processor.concurrency`            | `1`       | Classification jobs run at once. `2` measured ~40% faster with no errors on a 4-core host; capped at half of `postgres.max_conns`                         |
| `postgres.max_conns`               | `0`       | Database connection pool size; `0` = max(4, CPU count). Raise it before raising `processor.concurrency` above 2                                           |
| `storage_guard.max_database_size`  | `0` (off) | e.g. `200GB`. At this database size new DHT torrents pause (seed updates, Prowlarr, RSS and imports continue) and the `storage` health check reports down |
| `tmdb.enabled`                     | `true`    | Classify movies and TV against TMDB                                                                                                                       |
| `log.level`                        | `warn`    | Reduce log I/O under sustained crawl load; set `info` when troubleshooting                                                                                |

Most of these can also be changed on the Settings page; saved values there take precedence over `config.yml`. `system.check_updates` (default `true`) controls the once-a-day GitHub check behind the update notice; turn it off for an offline install.

Unknown keys in `config.yml` are ignored and logged as a warning at startup (with a "did you mean" hint for typos).

Environment variables set in the compose file:

| Variable            | Description                                                                                                                                                                                                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `TMDB_API_KEY`      | Free key from themoviedb.org/settings/api                                                                                                                                                                                                                                    |
| `POSTGRES_HOST`     | Postgres hostname (`postgres` in the compose above)                                                                                                                                                                                                                          |
| `POSTGRES_PASSWORD` | Must match the Postgres container's password                                                                                                                                                                                                                                 |
| `TZ`                | Set to `UTC` to keep UI timestamps correct                                                                                                                                                                                                                                   |
| `WORKERS_ENABLED`   | Optional. Comma list of workers to start when the container has no `command:`. Default: `http_server,queue_server,dht_crawler,prowlarr_crawler,rssfeed_poller,db_trim` (Prowlarr, RSS and trim idle until configured). Leave out `dht_crawler` to crawl only from DHT nodes. |

## Remote DHT nodes

A DHT node is bitmagnet running `dht-node`: the DHT crawler and nothing else, with no database.
It asks the main install which torrents it still needs, fetches them from the DHT and sends them
back; the main writes them. Use one to crawl from a machine behind a VPN, a VPS, or anywhere that
reaches the main on the LAN or over Tailscale. Several nodes can feed one main.

1. On the main, open **Settings › Network › DHT nodes** and choose **Add a DHT node**.
2. Copy the compose file it shows (plain, or behind gluetun) to the node's machine. The token is
   shown once.
3. `docker compose up -d`. The node appears as online within a minute.

| Variable      | On the node                                                                                      |
| ------------- | ------------------------------------------------------------------------------------------------ |
| `MAIN_URL`    | The main as the node sees it, e.g. `http://192.168.1.10:3333` or a Tailscale `100.x.y.z` address |
| `NODE_TOKEN`  | The node's token (`bmn_…`) from the main                                                         |
| `NODE_BUFFER` | Optional. Torrents held while the main is unreachable (default 5000)                             |

The main sets each node's crawl speed (its own, or one per node) and can pause it; the node
restarts itself to apply a change. While the main is down a node keeps crawling into its buffer
and sends it when the main is back; with the buffer full it stops fetching new torrents. Node
calls need the node's token: the login, the API key and the local network bypass do not open
them. Examples: [`deploy/examples/dht-node.yml`](deploy/examples/dht-node.yml),
[`deploy/examples/dht-node-gluetun.yml`](deploy/examples/dht-node-gluetun.yml).

Behind gluetun, `FIREWALL_OUTBOUND_SUBNETS` must include the network the main is on (its LAN
/24, `100.64.0.0/10` for Tailscale, or the Docker network when both run on one host).

**Moving from the DHT sidecar** (a second bitmagnet running `worker run --keys=dht_crawler` against
the main's Postgres): add a node on the main, change the sidecar's command to `dht-node` with
`MAIN_URL` and `NODE_TOKEN`, drop its database settings, and remove `DHT_CRAWLER_SIDECAR_*` from
the main. Until then the old sidecar keeps working, but no longer shows on the dashboard.

## How It Works

```
BitTorrent DHT
  -> DHT Crawler (info hash discovery, metadata fetch)
  -> Persist (Postgres, queue backpressure valve)
  -> Queue Processor (classification workflow)
  -> Classifier (content type -> local search -> metadata agents in your order)
  -> Searchable Index (web UI + GraphQL + Torznab)

Additional ingestion sources feed the same pipeline:
  Prowlarr indexers ---+
  RSS / Torznab feeds --+--> Importer -> Persist -> Queue Processor -> ...
  Bulk DB dumps -------+
```

The DHT crawler is the baseline source. Prowlarr, RSS, and bulk import all feed the same importer and persistence path, so everything lands in one searchable index regardless of where it came from. Classification runs the same workflow for every source. Database imports are classified by name only and their metadata lookups go through a slow background backlog (Settings › Metadata), so bulk imports never flood a metadata service.

## Requirements

- Docker host with a Postgres 16 instance (included in the compose above)
- A free [TMDB API key](https://www.themoviedb.org/settings/api) for content classification
- Optional: a running [Prowlarr](https://prowlarr.com) instance for indexer crawling
- Optional: [gluetun](https://github.com/qdm12/gluetun) for VPN-protected crawling

## Tech Stack

Go 1.23+, PostgreSQL 16, Angular, GraphQL (gqlgen), Docker multi-arch (amd64 + arm64). Metadata via TMDB and Plex-format metadata servers.

## License

[MIT](https://github.com/o51r15/bitmagnet/blob/main/LICENSE)

## Relationship to Upstream

This fork started from [bitmagnet-io/bitmagnet](https://github.com/bitmagnet-io/bitmagnet), and the credit for bitmagnet belongs to its authors. It has since diverged a lot: settings and setup live in the web UI, metadata comes from agents you choose (OMDb and the built-in ThePornDB lookup are gone), the DHT crawler can run on remote nodes, and the web UI was redesigned. Upstream fixes are still taken where they apply.

Please report problems with this fork in [its issues](https://github.com/o51r15/bitmagnet/issues), not to the original project or its Discord: they cannot help with what is different here. Issues and PRs welcome; this is a community project, not a commercial product.
