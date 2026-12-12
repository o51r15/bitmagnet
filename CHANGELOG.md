# CHANGELOG

All changes to this fork are documented here. Each entry links to the relevant upstream issue or PR
and the commit that implements the fix.

---

## [Unreleased]

## [1.0.0] — 2026-12-12

The first release of the modernized fork: modernization phases 0–6 (safety net, toolchain,
zero-config boot, settings in the UI, login, setup wizard, a redesigned web UI, live settings),
metadata agents and a rebuilt import, remote DHT nodes, and a round of stability fixes found by
running it in production.

### Stability, search and metadata (late 2026)

#### Fixed

- **Zombie processes.** The image runs `tini` as PID 1, so the processes left by health checks
  are reaped instead of piling up until the container hits its process limit.
- **Deadlocks between imports and the classifier.** Imports and the queue processor now write
  rows in key order, and the source triggers write in source order, so two writers can no longer
  lock the same rows in opposite orders and abort each other.
- **Block list flush.** A flush never panics, and a saved filter that reads back short or empty is
  no longer written over the good one.
- **Shutdown.** Metadata usage counts are saved before the database pool closes.
- **Slow queries on small sources.** Postgres planned some queries once for all values; "newest
  torrents from a small source" became a minutes-long walk of every torrent and froze the UI.
  Every query is now planned with its actual values (`plan_cache_mode=force_custom_plan`).
- **Settings that reverted.** After a save the Settings page showed the value from startup, and
  its next save wrote that old value back (RSS feeds vanished, edits reverted). Values are now
  reported as stored, and importing `config.yml` no longer overwrites values saved since startup.
  An RSS feed dialog saves only its own change onto the current list.
- **Metadata agent errors no longer fail classification.** The chain skips a failing agent and
  still asks the ones after it; an unmatched torrent is looked up again in 15 minutes. Five errors
  in a row pause the agent (10 minutes, doubling to an hour), shown under Settings › Metadata.
- **TMDB after a network blip.** A failed TMDB setup is retried after a minute instead of leaving
  TMDB off until the next restart.
- **Torznab capabilities** answer without the API key, so bitmagnet recognises its own feed in
  Prowlarr and never offers it as a source.
- A DHT node clears its last error once the main answers again. Workers chosen with
  `worker run --keys` show as locked in Settings.

#### Added

- **DHT nodes behind a forwarded VPN port.** Set `DHT_SERVER_PORT_FILE` to the file where gluetun
  writes its forwarded port; the node listens there, so other DHT peers can reach it, and restarts
  on the new port when the VPN changes it. The generated gluetun compose file and
  `deploy/examples/dht-node-gluetun.yml` include it.
- **Fast source-filtered search.** Each source keeps its torrents' published dates, so a search
  limited to a source scans only its own range; small sources get exact counts.
- **Lookup backlog by content type**: per-type counts on a redesigned card (counted in the
  background, so the card loads at once), Start/Pause and speed on the card, backfill by type,
  and per-server daily limits.
- Classification and title matching improvements from a review of real unmatched torrents.
- Metadata agents show whether a key is saved and can remove it.

#### Changed

- One switch for this container's DHT crawler, under Sources › DHT.
- The language picker is hidden and the UI is English until the translations cover this fork's
  pages (the files are kept).

### This fork's own identity, and UI fixes (2026)

#### Changed

- **Help and links** in the web UI point to this fork: its GitHub page, wiki, changelog and issue
  tracker. The original project's website, Discord and donation page are gone from the menu, the
  issue templates, the release notes and the Code of Conduct: its maintainers should not get
  questions about what is different here. The inherited copy of the original website is removed
  (docs are the wiki); the classifier JSON schema moved to `schemas/` and now matches this fork's
  classifier.
- **Health summary in plain words**: headlines ("Everything is working", "Something needs
  attention", "Starting up"), checks and "running in this container" shown apart, and a line under
  each saying what it means, such as where DHT crawling happens or that no size limit is set.

#### Fixed

- Torrent details next to a poster: the poster was sized from the window, so in the side panel
  the details were squeezed into a narrow strip and the release name broke every few letters. The
  name now runs full width and the poster is sized from the panel (stacked in narrow panels).

### Remote DHT nodes (2026)

The DHT crawler can run on other machines, behind a VPN or across Tailscale, and send what it
finds to the main install, which keeps the only database.

#### Added

- **`bitmagnet dht-node`** (`MAIN_URL`, `NODE_TOKEN`, optional `NODE_BUFFER`): the DHT server,
  meta info fetcher and crawler with no database or web UI. It asks the main which hashes it still
  needs, sends torrents (with files, cut to the main's limit) and seed counts in batches, and
  checks in every 30 seconds. While the main is unreachable it keeps crawling into a buffer of
  5,000 torrents and retries with backoff up to 5 minutes; with the buffer full it stops fetching
  new torrents until there is room. A pause or a new crawl speed on the main makes the node send
  its buffer and restart with the new settings. A refused token waits a minute before exiting.
- **Node API** under `/api/dht-node/v1` (migration 00036). Each node has its own token, stored
  only as a hash; the login, the API key and the local network bypass never open these calls.
  Per-node rate limits; a paused node gets no new work but can still send what it buffered.
- **Settings › Network › DHT nodes**: nodes with online state, version, address, torrents and seed
  counts sent, buffer use and warnings; per-node crawl speed, pause, rename, new token, remove;
  **Add a DHT node** shows the token once with a compose file (plain, or behind gluetun with
  `FIREWALL_OUTBOUND_SUBNETS` for the LAN and Tailscale). A switch turns this install's own
  crawler on or off.
- Overview: a **DHT crawling** card (nodes online, and whether this install crawls) and Needs
  attention entries for nodes that have not checked in or have a full buffer. The `dht` health
  check covers nodes.
- Examples: `deploy/examples/dht-node.yml`, `deploy/examples/dht-node-gluetun.yml`.

#### Changed

- The crawler no longer touches the database itself: deciding what to fetch and saving what it
  found go through one interface, used directly on the main and over HTTP on a node, so both follow
  the same rules.
- `dht_crawler.sidecar_enabled` and `sidecar_url` are gone; the `DHT_*SIDECAR*` variables log a
  note pointing to DHT nodes. An old sidecar keeps working but no longer shows on the dashboard.

#### Fixed

- Seed counts for a torrent that was trimmed or removed after it was found made Postgres refuse the
  whole batch of up to 1,000; the "torrent still exists" check never applied. Missing torrents are
  now skipped.

### Metadata and imports (2026, steps 1–6)

Database imports no longer flood metadata services, metadata comes from an ordered list of agents
you choose, and the import page was rebuilt.

#### Fixed

- **Imports no longer lose rows silently.** A torrent repeated within one batch made Postgres refuse
  the whole batch; batches are now de-duplicated, and a refused batch is retried row by row so only
  the bad rows are lost. NUL bytes and invalid UTF-8 are cleaned from names first. The result shows
  rows saved, merged, not saved, and why.
- **Files that were read wrongly or stopped early:** SQL statements longer than 10 MB, mysqldump
  `INSERT`s without a column list (columns now come from `CREATE TABLE`), `0x…`/`_binary`
  hashes, pg_dump `COPY`, CSV rows with more or fewer fields than the header, a UTF-8 BOM, and
  dumps that start with `--`/`/*` comments or `DROP TABLE`. magnetico SQLite files (binary
  hashes) imported nothing before.
- **Titles with junk around them now match**: leading site tags (`www.UIndex.org - …`,
  `[HorribleSubs]`), CJK release prefixes, anime `Title - 13` episodes.
- **Stricter, fairer title matching.** The fixed edit distance of 5 accepted "Cars" for "Cats";
  titles must now agree by 85% after normalising (`&`/and, accents, a leading "The", a year, a
  region tag), and movies must be within a year. Adjustable under Settings › Metadata › Show advanced.
- **Book volumes must agree.** A release named "… Vol. 04" could be matched to Vol. 11 of the same
  series, because both titles reduce to the series name. When the name and the candidate both have
  a volume, book or part number (from the title, subtitle or series position), they must match.
- `db_import.max_upload_bytes: 0` now means no limit (it refused every file).
- TMDB requests back off on HTTP 429 and use up to 10 connections.

#### Added

- **Lookup backlog** (migration 00031). Database imports are named and typed straight away with no
  outside lookups; movies and TV wait in a backlog that is worked through slowly (default about
  14,000 a day) and gives way whenever live torrents are waiting. Settings › Metadata shows what is
  waiting and can backfill earlier imports or re-check unmatched torrents.
- **Metadata agents** (migrations 00032, 00033). TMDB plus any server that speaks the Plex metadata
  provider format (such as TheTVDB-Provider or a ThePornDB provider), in an order you set. The first
  agent that recognises a torrent wins; lower agents only see what the ones above could not identify.
  Per agent: content types, requests per second, a daily limit (at the limit its torrents wait until
  midnight instead of going to the next agent), an optional "trust this server's own matching" for
  servers that match release names themselves, a test box, and "Remove its data", which unlinks its
  matches and puts those torrents back in the backlog.
- **Import page rebuilt** (migration 00034). Upload once with progress, then a preview (format,
  compression, estimated count, rows without a hash, sample rows, categories) and a table picker for
  dumps with several tables. gzip and bzip2 files, JSON arrays and magnet links are read. Imports show
  progress through the file and can be stopped. A history lists every import, and **Remove…** deletes
  an import's torrents except those also found another way (DHT, Prowlarr, RSS or another import),
  after showing the counts and asking for the name.
- `db_import.upload_dir`: where uploads wait (default: the system temp folder).
- **Ebook and audiobook agents** (migration 00035). Servers in the Audiobookshelf custom metadata
  provider format (Goodreads, Audible, Hardcover and similar providers) can be added as agents for
  ebooks, audiobooks and comics, with an optional Authorization header. Title and author are read
  from the torrent name ("Author - Title", "Title by Author", either way round). On a production
  sample, the servers tested together identified a third of ebook and half of audiobook torrents,
  which were all unmatched before.

#### Changed

- Adult torrents are looked up by their release name, and only by agents set to handle adult
  content. TMDB is no longer asked about them.
- The Connections settings tab is gone: the TMDB key is under Settings › Metadata.

#### Removed

- **OMDb enrichment and the built-in ThePornDB lookup.** Their env variables are ignored with a
  warning at startup; add a Plex-format server as a metadata agent instead. Custom
  `classifier.yml` files that mention `attach_omdb_content` or `attach_tpdb_content` still load
  (the actions do nothing).
- `db_import.classify_delay_seconds` and `db_import.classify_batch_size` (unused).

#### Upgrading

Migrations 00031–00035 create small new tables and touch no large ones, so they run in seconds. To
look up torrents from imports made before this version, use **Backfill imported torrents** under
Settings › Metadata.


### Fixed

- **Queue jobs now actually run concurrently** (`e08844b`). The poller only looked for the next job
  after the current one finished, so every queue was serial whatever its concurrency setting.
- **Processor concurrency cannot starve the database pool** (`c28e79e`). Each running job holds a
  pooled connection; at concurrency >= pool size the whole app stalled. Effective concurrency is now
  capped at half the pool, with a warning.
- **Bloom filter flush race** (`6b1e35d`). Two processes flushing at once caused `tuple concurrently
  updated` and a first-run duplicate key; now serialized with a Postgres advisory lock.
- **Prowlarr self-loop** (`f9153b4`). Indexers pointing back at bitmagnet (bitmagnet definition,
  own address, or a Torznab server titled "bitmagnet") are skipped instead of re-importing our own results.

### Added

- **First-run setup wizard** (phase 4). A new install opens a short wizard: create a login (optional
  local-network bypass), test and save a TMDB key, pick a storage mode ("Recent cache": DHT torrents
  kept for N days with a dry-run first day, or "Keep everything", plus a database size limit),
  connect Prowlarr and choose indexers, then add bitmagnet to Prowlarr in one click. Existing installs
  never see it (migration 00030). Skipped steps stay on the Overview page until done or dismissed.
- **Add bitmagnet to Prowlarr from the UI** (`POST /api/prowlarr/register`). Uses Prowlarr's Generic
  Torznab template with bitmagnet's API key, updates an existing indexer at the same address instead
  of duplicating it, and records it so bitmagnet never crawls itself. A brand-new, empty instance is
  added paused and switched on automatically once Prowlarr's test search finds torrents.
- `db_trim.live_after`: trim runs before this time only log what they would remove.
- `scripts/fresh-install-test.sh`: brings up an empty instance, sets it up through the wizard API and
  checks that searches through Prowlarr return results.

- **Optional login and API key** (phase 3, `8cbbab6`). Set a password in Settings › Security and every
  page and API needs a session or the API key; Torznab takes `?apikey=` (what Prowlarr sends).
  With no password set nothing changes, so upgrades never lock anyone out. `AUTH_METHOD=none` turns
  login off for a forgotten password. Optional bypass for the local network.
- **New web UI shell** (phase 3). Sidebar with Search, Overview (status cards and a "needs attention"
  list), Sources (DHT, Prowlarr, RSS feeds, Import), Settings (every setting, with where its value
  comes from, Reset, and env locks) and System (workers, health, queues, Restart). RSS feeds can be
  added and edited from the UI. Saved settings that need a restart show a bar with a one-click
  restart that reconnects on its own. Old addresses (`/dashboard`, `/prowlarr`, …) redirect.
- **Settings stored in the database** (phase 2): environment variables still win, then values saved
  in the UI, then `config.yml`, then defaults. One-click import of `config.yml` values.

- **Prowlarr from the web UI** (phase 1.5). Connect with URL and API key (URL base fixed up
  automatically), test indexers for usable info hashes, pick indexers, intervals and categories;
  changes apply immediately through a reconciler, with no restart. Existing `config.yml` setups keep
  crawling until imported with one click. New `settings` table and indexer state (migration 00028).
- `processor.concurrency` is a real setting (default 1; it was silently ignored before) and
  `postgres.max_conns` sizes the connection pool.
- Warnings for config-file keys nothing reads, with "did you mean" hints.
- `workers.enabled` / `WORKERS_ENABLED` and an image default `CMD ["worker","run"]`: no `command:` needed.
- `storage_guard.max_database_size`: pause new DHT torrents at a database size; `storage` health check.
- `/api/status/ingest` and a dashboard card showing the last torrent added per source.
- Postgres-backed test helper and tests for RSS/import parsers, config resolution, DB trim, queue and Prowlarr.

- **Settings that apply without a restart** (phase 6). RSS feeds, the log level, the database size
  limit and every `db_trim` option now take effect as soon as they are saved; the Settings page marks
  them "Applies now". Other settings still show "Restart required".
- **Log viewer** on the System page: the last 2,000 log lines from the running process, with a level
  filter, pause and copy (`GET /api/system/logs?since=&level=`). Nothing is written to disk.
- **Update notice**. Images built by CI now record their commit; once a day the app asks GitHub for
  the latest commit on `main` and the System page says when a newer image is available. Turn it off
  with `system.check_updates`. Local builds have no commit recorded and never check.
- **Redesigned web UI** (phase 5). One design system for every page: dark and light themes (or follow
  the system), indigo accent, Geist type, a grouped sidebar, a global search box (`/` focuses it),
  consistent status colours, and layouts that work on a phone (tables become cards). Search gains
  filter chips, a result line, a bulk bar and a detail panel on wide screens; Queues get readable
  charts and status chips. Saved themes from older versions map to light or dark.

- **Retest indexers that can't be used.** On the Prowlarr page, *No info hashes* and *Disabled*
  indexers get a test button and the group a **Retest these** button, since indexers and Prowlarr's
  definitions change. Usenet and incompatible (bitmagnet itself) rows are hidden unless ticked. An
  indexer re-enabled in Prowlarr shows as *Not tested yet* without a retest.
- Trim rules pick their source from a list of the sources in the database instead of a text box.

### Changed

- **Secrets are masked in logs.** API keys, passkeys and passwords in URLs (query values and
  `user:pass@`) are replaced with `***` in every log line, on stdout and in the log viewer.
- **Safer HTTP defaults** (`a4d028e`). `pprof` is no longer enabled by `http_server.options: ["*"]`
  (list it to opt in); browser cross-origin requests are refused unless
  `http_server.cors.allowed_origins` allows them (`["*"]` restores the old behaviour);
  `X-Forwarded-For` is ignored unless the sender is in the new `http_server.trusted_proxies`.
- Existing installs keep Torznab open after upgrading (migration 00029) until the API key check is
  switched on in Settings › Security.
- Defaults: `dht_crawler.scaling_factor` 10→1, `dht_crawler.save_files_threshold` 100→50,
  `log.level` info→warn.
- Generic `docker-compose.yml` with no config mount or command; the tuned layout moved to
  `deploy/examples/8gb-host.yml`. `scripts/disk-check.sh` now takes the data directory as an argument.
- Go 1.27.4 build images, Alpine 3.24; web UI on Angular 21 / Apollo Client 4.

---

## [0.2.0] — 2026-06-25

All v1 stability milestones complete. This release addresses the remaining crash and lockup
patterns not covered by v0.1.0 — focusing on UDP connection safety, network recovery, queue
management, disk protection, and deployment reliability.

### Fixed

- **Global UDP query semaphore** (`e62c755`) — M0.3
  Added `MaxConcurrentQueries int64` (default 512) to the DHT server and a global weighted
  semaphore acquired before every `Query()` send and released on return. Without this, at
  `scaling_factor: 10` up to 1,010 goroutines could simultaneously block on UDP operations.
  The semaphore adds hard backpressure without touching channel sizing or pipeline architecture.

- **DHT network recovery — reseed interval wired from config** (`9757191`) — M0.4 part 1
  `ReseedBootstrapNodesInterval` was hardcoded to 10 minutes in `factory.go`, silently ignoring
  the config field. Now reads from `params.Config.ReseedBootstrapNodesInterval`. Config default
  is 1 minute, so the effective recovery window dropped from 10 minutes to 1 minute immediately.

- **DHT network recovery — ktable health monitor** (`9757191`) — M0.4 part 2
  Added `runKtableHealthMonitor` goroutine to `bootstrap.go`. Checks `GetNodesForSampleInfoHashes`
  every 10 seconds. Three consecutive empty results (30 seconds with no routing table nodes)
  triggers an emergency bootstrap reseed directly, without waiting for the interval timer.
  Addresses Issue [#359](https://github.com/bitmagnet-io/bitmagnet/issues/359).

- **Queue backpressure valve** (`b06a191`) — M0.5
  Added `MaxQueueDepth: 50000` config default and `runQueueDepthMonitor` goroutine that caches
  the pending+retry job count every 30 seconds. When depth exceeds the threshold,
  `flushHashesToClassify` skips adding new classification jobs until the queue drains. Torrents
  are still persisted to the DB — only queue insertion is held back. Prevents unbounded
  `queue_jobs` table growth under TMDB rate limits.

- **Padding file threshold counting** (`932fa52`)
  The file persistence loop used the raw torrent file index against `saveFilesThreshold`, causing
  BEP-47 padding files to consume threshold slots even when skipped. Now uses a separate
  `savedCount` counter. Original file index preserved for the `Index` field as it is
  spec-meaningful in BitTorrent.

### Added

- **Build date in UI version display** (`1db85f8`, `d8b8bb8`)
  Added `BuildTime` variable to `internal/version/version.go`, injected via `-ldflags` at CI
  build time. The GraphQL version resolver now returns `built YYYY-MM-DD` for fork builds instead
  of `v-unknown`. Falls back to `dev` for local builds without ldflags. GitTag is only returned
  if it looks like a real semver tag (starts with `v`) — branch names like `main` are ignored.

- **Disk usage guardian script** (`3048dd5`) — M0.6
  Added `scripts/disk-check.sh`. Checks disk usage of the Postgres data volume and stops the
  bitmagnet container at a configurable threshold (default 85%). Designed to run as a host cron
  job. Stops only the crawler — Postgres keeps running to avoid WAL corruption.
  Addresses Issue [#187](https://github.com/bitmagnet-io/bitmagnet/issues/187) /
  [#495](https://github.com/bitmagnet-io/bitmagnet/issues/495).

- **Portainer-compatible deployment** (`f16d921`)
  `docker-compose.yml` uses absolute volume paths and inline credential placeholders for
  straightforward Portainer stack deployment. No `.env` file required.

- **`config/config.yml`** with safe runtime defaults
  Documents and sets `scaling_factor: 1`, `save_files_threshold: 50`,
  `processor.concurrency: 2`, `log.level: warn`.

- **V2 enrichment roadmap** (`2bdb3ce`)
  Scoped Prowlarr integration (reactive hash lookup + proactive indexer crawling) and public
  tracker RSS polling as future V2 milestones. Work deferred until all v1 stability work complete.

### Infrastructure

- `README.md` expanded with Portainer deployment guide, Postgres tuning explanation,
  per-parameter rationale table, and config reference.
- `ROADMAP.md` updated with completed milestone status and full V2 feature scope.

---

## [0.1.0] — 2026-06-23

Initial stability release. Five fixes applied addressing the primary root causes of the 24-hour
crash/lockup cycle.

### Fixed

- **`queue_jobs` expression index** (`c4291d7`)
  The queue server's job-fetch query was forcing a full table scan and 54MB in-memory sort of all
  pending rows on every single worker poll due to an unindexable `ORDER BY (status = 'retry') DESC`
  expression. Added a partial expression index reducing query time from ~447ms to ~0.23ms (~2000x).
  Dropped the 678MB GIN index on `(queue, payload)` that had accumulated with zero reads.
  *Upstream: Issue [#496](https://github.com/bitmagnet-io/bitmagnet/issues/496)*

- **`StableBloomFilter` pointer embed** (`b67e253`)
  The `internal/bloom` wrapper embedded `boom.StableBloomFilter` by value, making it unsafe to copy.
  Database `Scan` operations could trigger a nil pointer panic. Changed to pointer embed.
  *Upstream: PR [#446](https://github.com/bitmagnet-io/bitmagnet/pull/446)*

- **DHT bootstrap node list** (`2699390`)
  Removed stale and intermittently unreliable bootstrap nodes (`dht.anacrolix.link`,
  `router.silotis.us`) that were causing frequent DNS resolution failures and slow cold-start
  routing table population. Added `router.bittorrent.cloud:42069` as a current replacement.
  *Upstream: PR [#454](https://github.com/bitmagnet-io/bitmagnet/pull/454)*

- **Exclude BEP-47 padding files** (`eae031e`)
  Synthetic `.pad/<size>` entries inserted by torrent clients for piece alignment were being saved
  as `torrent_files` rows. These carry no content metadata and inflated file counts against the
  `save_files_threshold` cap. Now skipped during persistence.
  *Upstream: PR [#458](https://github.com/bitmagnet-io/bitmagnet/pull/458)*

### Added

- **GitHub Actions CI workflow** (`9dc16bf`)
  Builds and pushes a multi-arch Docker image (`linux/amd64` + `linux/arm64`) to
  `ghcr.io/o51r15/bitmagnet:latest` on every push to `main`. Each commit also tagged with its
  short SHA for pinning.

- **Hardened `docker-compose.yml`** (`561797d`)
  Tuned for 8GB host: `1GB` bitmagnet limit, `2GB` Postgres limit with `shared_buffers=512MB`,
  `work_mem=8MB`, `max_connections=50`, aggressive autovacuum, SSD-optimised `random_page_cost`.

- **`ROADMAP.md`** — full diagnostic and attack plan for all known remaining issues

- **`CHANGELOG.md`** — this file

### Infrastructure

- `README.md` updated to document fork goals, all changes, and known remaining issues
