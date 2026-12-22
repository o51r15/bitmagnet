# bitmagnet

A self-hosted torrent search engine. It crawls the BitTorrent DHT, works out what each torrent is, and lets you search the results from a web UI or from Prowlarr, Sonarr and Radarr as a Torznab indexer.

This is a fork of [bitmagnet-io/bitmagnet](https://github.com/bitmagnet-io/bitmagnet). Upstream is alpha software that tends to lock up its host under sustained load; this fork started by fixing that and has since added setup from the web UI, more torrent sources and more metadata providers. It is not affiliated with the upstream project, so please report problems [here](https://github.com/o51r15/bitmagnet/issues) rather than there. [Fork Changes](https://github.com/o51r15/bitmagnet/wiki/Fork-Changes) on the wiki lists everything that differs.

![Search](docs/screenshots/search.png)

| Overview | Prowlarr sources |
| --- | --- |
| ![Overview](docs/screenshots/overview.png) | ![Prowlarr sources](docs/screenshots/prowlarr.png) |

## What it does

bitmagnet joins the DHT, the peer-to-peer network torrent clients use to find each other, and collects the torrents people are sharing. It classifies each one (movie, episode, ebook, music, software and so on), matches it against TMDB and other metadata services, and stores the result in a Postgres database you own. Prowlarr indexers, RSS feeds and old database dumps can feed the same index.

What the fork adds:

- Stability fixes for the upstream lockups: indexed queue polling, a cap on DHT queries in flight, queue backpressure, network recovery, ordered writes so importers and the classifier can't deadlock, zombie process reaping and a database size limit.
- A first-run wizard (login, TMDB key, storage, Prowlarr) and a Settings page for everything else. Most settings apply as soon as you save.
- Prowlarr in both directions: crawl your Prowlarr indexers into the local index, and add bitmagnet to Prowlarr in one click.
- RSS and Torznab feeds polled on a schedule.
- Bulk import of RARBG, Pirate Bay, magnetico and other dumps (CSV, JSON, SQL, SQLite, gzip or bzip2) from the web UI, with a preview and a way to remove an import later.
- Metadata from TMDB plus Plex-format and Audiobookshelf-format servers (TheTVDB, ThePornDB, Goodreads, Audible and others), in the order you choose, with per-server rate and daily limits. Imported torrents are looked up slowly in the background so a large import doesn't flood a metadata service.
- Remote DHT nodes, so the crawler can run on another machine, behind a VPN or over Tailscale. The main install keeps the only database.
- Storage controls: a database size limit and per-source trim rules with a dry run.
- An optional login and API key, a reworked web UI with light and dark themes that works on a phone, a log viewer that masks secrets, and a notice when a new image is available.

## Quick start

1. Save this as `docker-compose.yml` (the same file is [in the repository](docker-compose.yml)):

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

3. Open `http://localhost:3333`. The setup wizard asks for a login, a TMDB key, storage limits and your Prowlarr details; you can skip any step. Torrents from the DHT start showing up within a few minutes.

No config file or `command:` is needed, and database migrations run on start.

To update, run `docker compose pull && docker compose up -d`. To stay on a release, pin the image tag, for example `ghcr.io/o51r15/bitmagnet:v1.0.0`.

Crawling the DHT shows your IP address to other peers, the same as any torrent client. To crawl through a VPN, run the crawler as a [DHT node behind gluetun](https://github.com/o51r15/bitmagnet/wiki/Remote-DHT-Nodes).

## Backup and restore

Everything bitmagnet knows, settings included, is in Postgres. Back it up with `pg_dump` from the database container:

```bash
docker exec bitmagnet-postgres pg_dump -U postgres -Fc bitmagnet > bitmagnet.dump
```

Stop bitmagnet before restoring. Restores, scheduled backups and moving to a new host are covered in [Backup and Restore](https://github.com/o51r15/bitmagnet/wiki/Backup-and-Restore).

## Configuration

Most settings are in the app under Settings. These are the environment variables you are most likely to need:

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `POSTGRES_HOST` | yes | `localhost` | Postgres hostname (`postgres` in the compose file above) |
| `POSTGRES_PASSWORD` | yes | | Must match the Postgres container's password |
| `TZ` | no | | `UTC` keeps timestamps in the UI correct |
| `TMDB_API_KEY` | no | shared key | Your own free key from themoviedb.org gives faster, steadier matching |
| `STORAGE_GUARD_MAX_DATABASE_SIZE` | no | `0` (off) | For example `200GB`: stop adding DHT torrents at this database size |
| `LOG_LEVEL` | no | `warn` | `info` for everyday detail, `debug` when troubleshooting |
| `WORKERS_ENABLED` | no | all six workers | Which parts run in this container; leave out `dht_crawler` to crawl only from DHT nodes |
| `AUTH_METHOD` | no | | `none` turns the login off, for a forgotten password |

Every setting has an environment variable, and a value set there is locked in the UI. [Configuration](https://github.com/o51r15/bitmagnet/wiki/Configuration) on the wiki has the full list, with defaults and which settings need a restart.

## Requirements

- A Docker host with Docker Compose, amd64 or arm64
- About 1 GB of RAM for bitmagnet and 2 GB for Postgres to start with, and more for Postgres as the index grows
- Disk for the database, roughly 4 GB per million torrents depending on how many files are kept per torrent. The size limit and trim rules keep this in check.

## Documentation

The [wiki](https://github.com/o51r15/bitmagnet/wiki) covers installation, every setting, Prowlarr, RSS feeds, imports, metadata agents, remote DHT nodes, storage, performance tuning and troubleshooting. Planned work is on the [Roadmap](https://github.com/o51r15/bitmagnet/wiki/Roadmap) page and released changes are in the [changelog](CHANGELOG.md).

## Related projects

[inspectarr](https://github.com/o51r15/inspectarr) watches your download client for bad releases and scores your Prowlarr indexers, which includes bitmagnet once it's added there.

More tools for Plex, Sonarr, Radarr and home servers are on [projects.sickbot.org](https://projects.sickbot.org/).

## Credits

bitmagnet was created by [mgdigital](https://github.com/mgdigital) and the [bitmagnet-io](https://github.com/bitmagnet-io/bitmagnet) contributors. This fork builds on their work and still takes upstream fixes where they apply.

## License

[MIT](LICENSE), as with the original project.
