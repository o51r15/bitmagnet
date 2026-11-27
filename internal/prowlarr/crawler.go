package prowlarr

import (
	"context"
	"fmt"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/importer"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"go.uber.org/zap"
	"gorm.io/gorm"
)

const defaultCrawlInterval = time.Hour

// CrawlNowFunc triggers an on-demand crawl of a specific Prowlarr indexer by ID.
// Exported so the GraphQL mutation resolver can call it.
type CrawlNowFunc func(indexerID int)

// seedUpdate holds seed/leech data for a single torrent hash.
type seedUpdate struct {
	id       protocol.ID
	seeders  int
	leechers int
}

type crawler struct {
	config Config
	// connFromEnv is true when PROWLARR_URL and PROWLARR_API_KEY came from the
	// environment; the UI then shows the connection read-only.
	connFromEnv bool
	client      atomic.Pointer[prowlarrClient] // nil while not configured
	store       Store
	db          lazy.Lazy[*gorm.DB]
	imp         lazy.Lazy[importer.Importer]
	logger      *zap.SugaredLogger
	triggerChan chan int
	stopped     chan struct{}

	rec    *reconciler
	prober *prober

	// inflight guards against overlapping crawls of the same indexer (a
	// scheduled tick and an on-demand trigger racing). Access under inflightMu.
	inflightMu sync.Mutex
	inflight   map[int]bool

	self selfDetector

	// crawlFn is crawlIndexer; tests replace it.
	crawlFn func(ctx context.Context, indexerID int, spec loopSpec)
}

func (c *crawler) effective(ctx context.Context) (Effective, error) {
	return resolveEffective(ctx, c.store, c.config, c.connFromEnv)
}

// start runs the reconciler and the on-demand trigger handler until stopped.
// The reconciler starts, stops and restarts per-indexer loops whenever the
// configuration changes, so connections and selections apply without a restart.
func (c *crawler) start() {
	ctx, cancel := context.WithCancel(context.Background())

	go func() {
		<-c.stopped
		cancel()
	}()

	if ids, err := c.store.SelfIndexerIDs(ctx); err == nil {
		c.self.known.add(ids...)
	}

	if eff, err := c.effective(ctx); err == nil && eff.SelectionFromDB && len(c.config.Indexers) > 0 {
		c.logger.Warnw("prowlarr: the indexers list in config.yml is ignored; indexers are managed on the Prowlarr page",
			"yaml_indexers", len(c.config.Indexers))
	}

	go c.rec.Run(ctx)
	go c.enablePendingLoop(ctx, 2*time.Minute)

	for {
		select {
		case <-ctx.Done():
			return
		case indexerID := <-c.triggerChan:
			// Only indexers with a running loop can be crawled on demand, with the
			// same name and categories as their scheduled crawls.
			if spec, ok := c.rec.spec(indexerID); ok {
				go c.crawlFn(ctx, indexerID, spec)
			}
		}
	}
}

func (c *crawler) runIndexerLoop(ctx context.Context, indexerID int, spec loopSpec) {
	// Crawl immediately on start, then repeat on interval
	c.crawlFn(ctx, indexerID, spec)

	ticker := time.NewTicker(spec.interval)
	defer ticker.Stop()

	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			c.crawlFn(ctx, indexerID, spec)
		}
	}
}

func (c *crawler) crawlSpec(ctx context.Context, indexerID int, spec loopSpec) {
	c.crawlIndexer(ctx, indexerID, spec.name, spec.categories)
}

func (c *crawler) crawlIndexer(ctx context.Context, indexerID int, indexerName string, categories []int) {
	// Skip if a crawl for this indexer is already running (a scheduled tick and
	// an on-demand trigger can otherwise overlap and double-import / race writes).
	c.inflightMu.Lock()
	if c.inflight[indexerID] {
		c.inflightMu.Unlock()
		c.logger.Debugw("prowlarr: crawl already in progress, skipping", "indexer_id", indexerID)
		return
	}
	c.inflight[indexerID] = true
	c.inflightMu.Unlock()
	defer func() {
		c.inflightMu.Lock()
		delete(c.inflight, indexerID)
		c.inflightMu.Unlock()
	}()

	c.logger.Infow("prowlarr: crawling indexer", "indexer_id", indexerID)

	// Load high-water mark for this indexer
	lastSeen := c.loadLastSeen(indexerID)

	cl := c.client.Load()
	if cl == nil {
		return
	}

	results, err := cl.search(ctx, indexerID, categories)
	if err != nil {
		if ctx.Err() != nil {
			return // loop cancelled by a configuration change
		}
		c.logger.Warnw("prowlarr: search failed", "indexer_id", indexerID, "error", err)
		c.recordCrawl(indexerID, 0, err)
		return
	}

	// Track the newest publishDate across all results for state update
	var maxDate time.Time
	for _, r := range results {
		if r.PublishDate.After(maxDate) {
			maxDate = r.PublishDate
		}
	}

	// Collect seed refresh candidates from ALL results (before date filtering).
	// If seed_refresh is enabled, update seed counts for existing torrents whose
	// source row hasn't been updated in seed_refresh_max_age_days.
	var staleRefreshUpdates []seedUpdate
	if c.config.SeedRefreshEnabled && c.config.SeedRefreshMaxAgeDays > 0 {
		for _, r := range results {
			if r.InfoHash == "" || (r.Seeders <= 0 && r.Leechers <= 0) {
				continue
			}
			id, parseErr := protocol.ParseID(strings.ToLower(r.InfoHash))
			if parseErr != nil {
				continue
			}
			staleRefreshUpdates = append(staleRefreshUpdates, seedUpdate{id: id, seeders: r.Seeders, leechers: r.Leechers})
		}
	}

	// Filter to results at or after the last-seen high-water mark. Using >=
	// (rather than strict >) means items sharing the exact boundary timestamp
	// are not permanently skipped; imports are idempotent so the small amount
	// of boundary re-processing is harmless.
	var newResults []SearchResult
	for _, r := range results {
		if !r.PublishDate.Before(lastSeen) {
			newResults = append(newResults, r)
		}
	}
	results = newResults

	imp, err := c.imp.Get()
	if err != nil {
		c.logger.Warnw("prowlarr: failed to get importer", "error", err)
		return
	}

	source := fmt.Sprintf("prowlarr-%d", indexerID)
	ai := imp.New(ctx, importer.Info{
		ID: fmt.Sprintf("prowlarr-%d-%d", indexerID, time.Now().Unix()),
	})

	// Collect seed data during import loop, apply after Drain() when rows exist.
	var seedUpdates []seedUpdate

	imported := 0
	for _, r := range results {
		if r.InfoHash == "" {
			continue
		}
		id, parseErr := protocol.ParseID(strings.ToLower(r.InfoHash))
		if parseErr != nil {
			c.logger.Debugw("prowlarr: skipping result with invalid hash",
				"title", r.Title, "hash", r.InfoHash, "error", parseErr)
			continue
		}
		if importErr := ai.Import(importer.Item{
			Source:      source,
			SourceName:  indexerName,
			InfoHash:    id,
			Name:        r.Title,
			Size:        uint(max(r.Size, 0)), // guard: r.Size is int64; negative values wrap silently without this
			ContentType: contentTypeForCategories(r.Categories),
			PublishedAt: r.PublishDate,
		}); importErr != nil {
			c.logger.Warnw("prowlarr: import error", "error", importErr)
			break
		}
		imported++
		if r.Seeders > 0 || r.Leechers > 0 {
			seedUpdates = append(seedUpdates, seedUpdate{id: id, seeders: r.Seeders, leechers: r.Leechers})
		}
	}

	ai.Drain()
	if closeErr := ai.Close(); closeErr != nil {
		c.logger.Warnw("prowlarr: import close error", "indexer_id", indexerID, "error", closeErr)
	}

	// Apply seed counts AFTER Close() — Drain() only waits for items to be
	// buffered, but the final partial batch (< 100 items) isn't flushed to DB
	// until Close() calls flushLocked(). Running updates before Close() means
	// the source rows don't exist yet and the UPDATE matches 0 rows.
	// Batched into a single transaction to avoid one commit per hash (N+1).
	c.applySeedCounts(source, seedUpdates)
	// Refresh stale seed counts for existing torrents discovered in this crawl
	if len(staleRefreshUpdates) > 0 {
		refreshed := c.refreshStaleSeedCounts(source, staleRefreshUpdates)
		if refreshed > 0 {
			c.logger.Infow("prowlarr: refreshed stale seed counts",
				"indexer_id", indexerID, "refreshed", refreshed)
		}
	}
	if !maxDate.IsZero() {
		c.saveLastSeen(indexerID, maxDate)
	}
	c.recordCrawl(indexerID, imported, nil)
	c.logger.Infow("prowlarr: crawl complete",
		"indexer_id", indexerID, "imported", imported, "new_results", len(results), "last_seen", maxDate)
}

// recordCrawl stores the outcome of a crawl for the Prowlarr page.
func (c *crawler) recordCrawl(indexerID, imported int, crawlErr error) {
	if c.store == nil {
		return
	}

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	if err := c.store.RecordCrawl(ctx, indexerID, imported, crawlErr); err != nil {
		c.logger.Debugw("prowlarr: could not record crawl", "indexer_id", indexerID, "error", err)
	}

	if imported > 0 {
		// New torrents: let the next page load refresh the per-source counts.
		countsCache.mu.Lock()
		countsCache.at = time.Time{}
		countsCache.mu.Unlock()
	}
}

// applySeedCounts writes the indexer-reported seeders/leechers onto the
// Prowlarr source rows in torrents_torrent_sources. All updates run inside a
// single transaction so the crawl pays one commit instead of one per hash.
func (c *crawler) applySeedCounts(source string, updates []seedUpdate) {
	if len(updates) == 0 {
		return
	}
	d, err := c.db.Get()
	if err != nil {
		return
	}
	txErr := d.Transaction(func(tx *gorm.DB) error {
		for _, su := range updates {
			if err := tx.Exec(
				`UPDATE torrents_torrent_sources SET seeders = ?, leechers = ? WHERE info_hash = ? AND source = ?`,
				su.seeders, su.leechers, su.id, source,
			).Error; err != nil {
				return err
			}
		}
		return nil
	})
	if txErr != nil {
		c.logger.Debugw("prowlarr: failed to apply seed counts", "source", source, "error", txErr)
	}
}

// refreshStaleSeedCounts updates seed/leech counts for existing torrents whose
// source row is older than seed_refresh_max_age_days. Returns the number of rows updated.
func (c *crawler) refreshStaleSeedCounts(source string, updates []seedUpdate) int {
	d, err := c.db.Get()
	if err != nil {
		return 0
	}
	cutoff := time.Now().AddDate(0, 0, -c.config.SeedRefreshMaxAgeDays)
	refreshed := 0
	txErr := d.Transaction(func(tx *gorm.DB) error {
		for _, su := range updates {
			result := tx.Exec(
				`UPDATE torrents_torrent_sources
				 SET seeders = ?, leechers = ?, updated_at = NOW()
				 WHERE info_hash = ? AND source = ? AND updated_at < ?`,
				su.seeders, su.leechers, su.id, source, cutoff,
			)
			if result.Error != nil {
				return result.Error
			}
			if result.RowsAffected > 0 {
				refreshed++
			}
		}
		return nil
	})
	if txErr != nil {
		c.logger.Debugw("prowlarr: failed to refresh stale seed counts", "source", source, "error", txErr)
		return 0
	}
	return refreshed
}

// loadLastSeen returns the last seen publishDate for an indexer, or zero time if unknown.
func (c *crawler) loadLastSeen(indexerID int) time.Time {
	d, err := c.db.Get()
	if err != nil {
		c.logger.Warnw("prowlarr: failed to get db for state load", "error", err)
		return time.Time{}
	}
	var lastSeen time.Time
	row := d.Raw(
		"SELECT last_seen_publish_date FROM prowlarr_indexer_state WHERE indexer_id = ?",
		indexerID,
	).Scan(&lastSeen)
	if row.Error != nil || row.RowsAffected == 0 {
		return time.Time{}
	}
	return lastSeen
}

// saveLastSeen updates the high-water mark publishDate for an indexer.
func (c *crawler) saveLastSeen(indexerID int, date time.Time) {
	d, err := c.db.Get()
	if err != nil {
		c.logger.Warnw("prowlarr: failed to get db for state save", "error", err)
		return
	}
	result := d.Exec(
		`INSERT INTO prowlarr_indexer_state (indexer_id, last_seen_publish_date)
		VALUES (?, ?)
		ON CONFLICT (indexer_id) DO UPDATE SET last_seen_publish_date = EXCLUDED.last_seen_publish_date
		WHERE prowlarr_indexer_state.last_seen_publish_date < EXCLUDED.last_seen_publish_date`,
		indexerID, date,
	)
	if result.Error != nil {
		c.logger.Warnw("prowlarr: failed to save indexer state", "indexer_id", indexerID, "error", result.Error)
	}
}
