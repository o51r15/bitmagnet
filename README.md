<div align="center">

<img src=".github/assets/bitmagnet-mark.svg" alt="bitmagnet" width="120">

# bitmagnet

**Your own torrent search engine: crawl the BitTorrent DHT, identify what you find, search it from a web UI or Prowlarr.**

A stability-hardened, actively developed fork of [bitmagnet](https://github.com/bitmagnet-io/bitmagnet), set up entirely from the web UI.

[![GitHub last commit](https://img.shields.io/github/last-commit/o51r15/bitmagnet)](https://github.com/o51r15/bitmagnet)
[![Latest Release](https://img.shields.io/github/v/release/o51r15/bitmagnet?color=indigo)](https://github.com/o51r15/bitmagnet/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Go](https://img.shields.io/badge/go-1.27-blue.svg)](https://go.dev/)

</div>

---

> **Active fork.** Upstream bitmagnet is alpha software that tends to lock up its host under sustained load. This fork fixed that first, then kept going: setup in the browser, Prowlarr and RSS sources, bulk imports, metadata from servers you choose, and DHT crawling from other machines. It is not affiliated with the upstream project; report problems [here](https://github.com/o51r15/bitmagnet/issues), not there. See [Fork Changes](https://github.com/o51r15/bitmagnet/wiki/Fork-Changes) for the full list.

## What It Does

bitmagnet joins the BitTorrent DHT, the peer-to-peer network torrent clients use to find each other, and collects the torrents people are sharing. It works out what each one is (a movie, an episode, an ebook, music, software), matches it to TMDB and other metadata services, and keeps it all in your own searchable index.

You search it in the web UI, or add it to Prowlarr, Sonarr and Radarr as a Torznab indexer that no one can take down. Prowlarr indexers, RSS feeds and old database dumps can feed the same index.

## Features

- **Runs for months, not hours** — the upstream crash-and-lockup cycle is fixed: indexed queue polling, a UDP query cap, queue backpressure, DHT network recovery, no deadlocks between writers, zombie reaping, and a database size guard
- **Set up in the browser** — a first-run wizard (login, TMDB key, storage, Prowlarr), and every common setting on one Settings page; most apply the moment you save
- **Prowlarr in both directions** — crawl your Prowlarr indexers into a local index that survives indexer outages, and add bitmagnet to Prowlarr in one click
- **RSS and Torznab feeds** — polled on a schedule; info hashes found in magnets, Torznab attributes, ezRSS blocks or bare GUIDs
- **Bulk import** — RARBG, Pirate Bay, magnetico and other dumps (CSV, JSON, SQL, SQLite, gzip/bzip2) from the web UI, with a preview, progress, history and one-click removal
- **Metadata agents** — TMDB plus Plex-format and Audiobookshelf-format servers (TheTVDB, ThePornDB, Goodreads, Audible…) in the order you choose, with per-server speed and daily limits
- **A gentle lookup backlog** — imported torrents are named at once and looked up slowly in the background, so millions of rows never flood a metadata service
- **Remote DHT nodes** — crawl from other machines, behind a VPN or over Tailscale, with forwarded-port support for gluetun; the main install keeps the only database
- **Storage you control** — a size limit, per-source trim rules with a dry run, and protection for Prowlarr and imported torrents
- **Built for people, not just operators** — optional login and API key, a redesigned UI with dark and light themes that works on a phone, a log viewer with secrets masked, and a notice when a new image is out

## Quick Start

### Docker Compose (recommended)

1. Save this as `docker-compose.yml` (it is also [in the repository](docker-compose.yml)):

```yaml
services:
  bitmagnet:
    image: ghcr.io/o51r15/bitmagnet:latest
    container_name: bitmagnet
    restart: unless-stopped
    ports:
      - "3333:3333"       # web UI, API, Torznab
      - "3334:3334/tcp"   # DHT
      - "3334:3334/udp"   # DHT
    environment:
      - POSTGRES_HOST=postgres
      - POSTGRES_PASSWORD=postgres       # change both passwords together
      - TZ=UTC
    ulimits:
      nofile:
        soft: 65535
        hard: 65535
    depends_on:
      postgres:
        condition: service_healthy

  postgres:
    image: postgres:16-alpine
    container_name: bitmagnet-postgres
    restart: unless-stopped
    shm_size: 256m
    environment:
      - POSTGRES_PASSWORD=postgres       # must match the bitmagnet service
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

3. Open **http://localhost:3333**. The setup wizard walks you through a login, a TMDB key, storage and Prowlarr; every step can be skipped. Torrents from the DHT start appearing within minutes.

No config file and no `command:` are needed. Database migrations run on start.

> **Updating:** `docker compose pull && docker compose up -d`. Pin a release with `ghcr.io/o51r15/bitmagnet:v1.0.0`.

> **Crawling the DHT shows your IP address to other peers.** To crawl through a VPN, run the crawler as a [DHT node behind gluetun](https://github.com/o51r15/bitmagnet/wiki/Remote-DHT-Nodes).

## Backup & Restore

Everything bitmagnet knows lives in Postgres, settings included. Back up with `pg_dump` from the database container:

```bash
docker exec bitmagnet-postgres pg_dump -U postgres -Fc bitmagnet > bitmagnet.dump
```

Stop bitmagnet before a restore. Restoring, scheduling and moving to a new host are covered in [Backup and Restore](https://github.com/o51r15/bitmagnet/wiki/Backup-and-Restore).

## Configuration

Most settings live in the app (**Settings**). These are the Docker environment variables you are most likely to need:

| Setting                           | Required | Default            | Description                                                            |
| --------------------------------- | -------- | ------------------ | ---------------------------------------------------------------------- |
| `POSTGRES_HOST`                   | **Yes**  | `localhost`        | Postgres hostname (`postgres` in the compose file above)               |
| `POSTGRES_PASSWORD`               | **Yes**  | —                  | Must match the Postgres container's password                           |
| `TZ`                              | No       | —                  | `UTC` keeps timestamps in the UI correct                               |
| `TMDB_API_KEY`                    | No       | shared key         | Your own free key from themoviedb.org gives faster, steadier matching |
| `STORAGE_GUARD_MAX_DATABASE_SIZE` | No       | `0` (off)          | e.g. `200GB`: pause new DHT torrents at this database size             |
| `LOG_LEVEL`                       | No       | `warn`             | `info` for everyday detail, `debug` when troubleshooting               |
| `WORKERS_ENABLED`                 | No       | all six workers    | Which parts run in this container; leave out `dht_crawler` to crawl only from DHT nodes |
| `AUTH_METHOD`                     | No       | —                  | `none` turns the login off, for a forgotten password                   |

Every setting has an environment variable, and a value set there is locked in the UI. The full list, with defaults and which settings apply without a restart, is in [Configuration](https://github.com/o51r15/bitmagnet/wiki/Configuration).

## Roadmap

See the [Roadmap](https://github.com/o51r15/bitmagnet/wiki/Roadmap) on the wiki for planned features.

## Documentation

The **[Wiki](https://github.com/o51r15/bitmagnet/wiki)** has everything else, including:

- [Installation](https://github.com/o51r15/bitmagnet/wiki/Installation) and [FAQ](https://github.com/o51r15/bitmagnet/wiki/FAQ)
- [Fork Changes](https://github.com/o51r15/bitmagnet/wiki/Fork-Changes) — what differs from upstream bitmagnet, and switching an upstream install
- [Prowlarr Integration](https://github.com/o51r15/bitmagnet/wiki/Prowlarr-Integration), [RSS Feeds](https://github.com/o51r15/bitmagnet/wiki/RSS-Feeds) and [Database Import](https://github.com/o51r15/bitmagnet/wiki/Database-Import)
- [Metadata Agents](https://github.com/o51r15/bitmagnet/wiki/Metadata-Agents) and the [Lookup Backlog](https://github.com/o51r15/bitmagnet/wiki/Lookup-Backlog)
- [Remote DHT Nodes](https://github.com/o51r15/bitmagnet/wiki/Remote-DHT-Nodes) — crawling through a VPN
- [Storage and Trimming](https://github.com/o51r15/bitmagnet/wiki/Storage-and-Trimming) and [Performance Tuning](https://github.com/o51r15/bitmagnet/wiki/Performance-Tuning)
- [Troubleshooting](https://github.com/o51r15/bitmagnet/wiki/Troubleshooting)

## Requirements

- A Docker host with Docker Compose (amd64 or arm64)
- About 1 GB RAM for bitmagnet and 2 GB for Postgres to start; more Postgres memory as the index grows
- Disk for the database: roughly 4 GB per million torrents, depending on how many files you keep per torrent (a database size limit and trim rules keep it in check)

## Tech Stack

Go 1.27, PostgreSQL 16, Angular 21, GraphQL (gqlgen), Docker images for amd64 and arm64

## Credits

bitmagnet was created by [mgdigital](https://github.com/mgdigital) and the [bitmagnet-io](https://github.com/bitmagnet-io/bitmagnet) contributors. This fork builds on their work and still takes upstream fixes where they apply.

## License

[MIT](LICENSE) — original project by [bitmagnet-io](https://github.com/bitmagnet-io/bitmagnet).
