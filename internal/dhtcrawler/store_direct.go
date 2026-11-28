package dhtcrawler

import (
	"context"
	"database/sql/driver"
	"sync"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/blocking"
	"github.com/bitmagnet-io/bitmagnet/internal/concurrency"
	"github.com/bitmagnet-io/bitmagnet/internal/database/dao"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/processor"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/bitmagnet-io/bitmagnet/internal/storageguard"
	"go.uber.org/fx"
	"go.uber.org/zap"
	"gorm.io/gorm/clause"
)

// DirectStore is the Store backed by the main install's database. The main's
// own crawler uses it, and so does the node API on behalf of remote nodes, so
// both follow exactly the same rules.
type DirectStore struct {
	dao                lazy.Lazy[*dao.Query]
	blockingManager    lazy.Lazy[blocking.Manager]
	storageGuard       *storageguard.Guard
	saveFilesThreshold uint
	rescrapeThreshold  time.Duration
	maxQueueDepth      uint
	queueDepth         *concurrency.AtomicValue[int64]
	logger             *zap.SugaredLogger

	monitorOnce sync.Once
	baseCtx     context.Context
	cancel      context.CancelFunc
}

type DirectStoreParams struct {
	fx.In
	Config          Config
	Dao             lazy.Lazy[*dao.Query]
	BlockingManager lazy.Lazy[blocking.Manager]
	StorageGuard    *storageguard.Guard `optional:"true"`
	Logger          *zap.SugaredLogger
	Lifecycle       fx.Lifecycle
}

func NewDirectStore(p DirectStoreParams) *DirectStore {
	s := newDirectStore(p.Config, p.Dao, p.BlockingManager, p.StorageGuard, p.Logger)
	p.Lifecycle.Append(fx.Hook{OnStop: func(context.Context) error {
		s.cancel()
		return nil
	}})

	return s
}

// NewDirectStoreFrom builds a DirectStore outside fx (tests, tools). Call
// Close when done with it.
func NewDirectStoreFrom(
	cfg Config,
	d lazy.Lazy[*dao.Query],
	bm lazy.Lazy[blocking.Manager],
	guard *storageguard.Guard,
	logger *zap.SugaredLogger,
) *DirectStore {
	return newDirectStore(cfg, d, bm, guard, logger)
}

// Close stops the queue depth monitor.
func (s *DirectStore) Close() { s.cancel() }

func newDirectStore(
	cfg Config,
	d lazy.Lazy[*dao.Query],
	bm lazy.Lazy[blocking.Manager],
	guard *storageguard.Guard,
	logger *zap.SugaredLogger,
) *DirectStore {
	ctx, cancel := context.WithCancel(context.Background())

	return &DirectStore{
		dao:                d,
		blockingManager:    bm,
		storageGuard:       guard,
		saveFilesThreshold: cfg.SaveFilesThreshold,
		rescrapeThreshold:  cfg.RescrapeThreshold,
		maxQueueDepth:      cfg.MaxQueueDepth,
		queueDepth:         &concurrency.AtomicValue[int64]{},
		logger:             logger.Named("dht_store"),
		baseCtx:            ctx,
		cancel:             cancel,
	}
}

var _ Store = (*DirectStore)(nil)

// Triage applies the crawl rules to a batch of discovered hashes:
//  1. Not in the database: fetch the meta info.
//  2. In the database but without full file details (for example imported
//     outside the crawler): fetch the meta info.
//  3. Known, but seeders/leechers unknown or outdated: scrape.
//  4. Known and fresh, or blocked: leave alone (absent from the result).
func (s *DirectStore) Triage(ctx context.Context, hashes []protocol.ID) (map[protocol.ID]TriageAction, error) {
	bm, err := s.blockingManager.Get()
	if err != nil {
		return nil, err
	}

	filtered, err := bm.Filter(ctx, hashes)
	if err != nil {
		return nil, err
	}

	out := make(map[protocol.ID]TriageAction, len(filtered))
	if len(filtered) == 0 {
		return out, nil
	}

	q, err := s.dao.Get()
	if err != nil {
		return nil, err
	}

	valuers := make([]driver.Valuer, 0, len(filtered))
	for _, h := range filtered {
		valuers = append(valuers, h)
	}

	var result []*triageResult
	if err := q.Torrent.WithContext(ctx).Select(
		q.Torrent.InfoHash,
		q.Torrent.FilesStatus,
		q.Torrent.FilesCount,
		q.TorrentsTorrentSource.Seeders,
		q.TorrentsTorrentSource.Leechers,
		q.TorrentsTorrentSource.UpdatedAt,
	).LeftJoin(
		q.TorrentsTorrentSource,
		q.Torrent.InfoHash.EqCol(q.TorrentsTorrentSource.InfoHash),
		q.TorrentsTorrentSource.Source.Eq("dht"),
	).Where(
		q.Torrent.InfoHash.In(valuers...),
	).UnderlyingDB().Find(&result).Error; err != nil {
		return nil, err
	}

	found := make(map[protocol.ID]triageResult, len(result))
	for _, t := range result {
		found[t.InfoHash] = *t
	}

	for _, h := range filtered {
		if a := s.triageOne(found, h); a != TriageSkip {
			out[h] = a
		}
	}

	return out, nil
}

func (s *DirectStore) triageOne(found map[protocol.ID]triageResult, h protocol.ID) TriageAction {
	t, ok := found[h]
	if !ok ||
		t.FilesStatus == model.FilesStatusNoInfo ||
		(t.FilesStatus != model.FilesStatusSingle && !t.FilesCount.Valid) ||
		(t.FilesStatus == model.FilesStatusOverThreshold && t.FilesCount.Uint <= s.saveFilesThreshold) {
		return TriageGetPeers
	}

	if !t.Seeders.Valid || !t.Leechers.Valid ||
		t.UpdatedAt.Before(time.Now().Add(-s.rescrapeThreshold)) {
		return TriageScrape
	}

	return TriageSkip
}

type triageResult struct {
	InfoHash    protocol.ID
	FilesStatus model.FilesStatus
	FilesCount  model.NullUint
	Seeders     model.NullUint
	Leechers    model.NullUint
	UpdatedAt   time.Time
}

// PersistTorrents writes a batch of new torrents in one transaction and queues
// them for classification. Once the database hits its size limit the batch is
// dropped (the storage guard logs the transition once).
func (s *DirectStore) PersistTorrents(ctx context.Context, torrents []model.Torrent) (PersistResult, error) {
	if s.storageGuard != nil && s.storageGuard.Exceeded() {
		return PersistResult{SkippedStorageLimit: len(torrents)}, nil
	}

	if len(torrents) == 0 {
		return PersistResult{}, nil
	}

	q, err := s.dao.Get()
	if err != nil {
		return PersistResult{}, err
	}

	s.startMonitor()

	torrentsToPersist := make([]*model.Torrent, 0, len(torrents))

	var (
		filesToPersist   []*model.TorrentFile
		sourcesToPersist []*model.TorrentsTorrentSource
		piecesToPersist  []*model.TorrentPieces
		hashesToClassify []protocol.ID
	)

	seen := make(map[protocol.ID]struct{}, len(torrents))

	for _, in := range torrents {
		if _, ok := seen[in.InfoHash]; ok {
			continue
		}

		seen[in.InfoHash] = struct{}{}

		t := in
		for i := range t.Files {
			filesToPersist = append(filesToPersist, &t.Files[i])
		}

		for i := range t.Sources {
			sourcesToPersist = append(sourcesToPersist, &t.Sources[i])
		}

		if len(t.Pieces.Pieces) > 0 {
			pc := t.Pieces
			piecesToPersist = append(piecesToPersist, &pc)
		}

		t.Files = nil
		t.Sources = nil
		t.Pieces = model.TorrentPieces{}
		torrentsToPersist = append(torrentsToPersist, &t)
		hashesToClassify = append(hashesToClassify, t.InfoHash)
	}

	queueJobs := s.classifyJobs(hashesToClassify)

	if err := q.Transaction(func(tx *dao.Query) error {
		if err := tx.WithContext(ctx).Torrent.Clauses(clause.OnConflict{
			Columns: []clause.Column{{Name: string(q.Torrent.InfoHash.ColumnName())}},
			DoUpdates: clause.AssignmentColumns([]string{
				string(q.Torrent.Name.ColumnName()),
				string(q.Torrent.FilesStatus.ColumnName()),
				string(q.Torrent.FilesCount.ColumnName()),
				string(q.Torrent.UpdatedAt.ColumnName()),
			}),
		}).CreateInBatches(torrentsToPersist, 100); err != nil {
			return err
		}
		if len(filesToPersist) > 0 {
			if err := tx.WithContext(ctx).TorrentFile.Clauses(clause.OnConflict{
				DoNothing: true,
			}).CreateInBatches(filesToPersist, 100); err != nil {
				return err
			}
		}
		if len(sourcesToPersist) > 0 {
			if err := tx.WithContext(ctx).TorrentsTorrentSource.Clauses(clause.OnConflict{
				DoNothing: true,
			}).CreateInBatches(sourcesToPersist, 100); err != nil {
				return err
			}
		}
		if len(piecesToPersist) > 0 {
			if err := tx.WithContext(ctx).TorrentPieces.Clauses(clause.OnConflict{
				DoNothing: true,
			}).CreateInBatches(piecesToPersist, 10); err != nil {
				return err
			}
		}
		if len(queueJobs) > 0 {
			return tx.WithContext(ctx).QueueJob.CreateInBatches(queueJobs, 10)
		}
		return nil
	}); err != nil {
		return PersistResult{}, err
	}

	return PersistResult{Persisted: len(torrentsToPersist)}, nil
}

// classifyJobs builds classifier jobs in batches of classifyBatchSize. With the
// queue over its configured depth no jobs are made: the torrents are still
// saved and get queued on the next reprocess run once the queue drains.
func (s *DirectStore) classifyJobs(hashes []protocol.ID) []*model.QueueJob {
	if len(hashes) == 0 {
		return nil
	}

	if s.maxQueueDepth > 0 && s.queueDepth.Get() >= int64(s.maxQueueDepth) {
		s.logger.Debugw("queue depth threshold reached, skipping classification",
			"depth", s.queueDepth.Get(), "max", s.maxQueueDepth)

		return nil
	}

	var jobs []*model.QueueJob

	for start := 0; start < len(hashes); start += classifyBatchSize {
		end := min(start+classifyBatchSize, len(hashes))

		job, err := processor.NewQueueJob(processor.MessageParams{
			InfoHashes: hashes[start:end],
		},
			// delay the classifier by a minute to allow time for the S/L scrape:
			model.QueueJobDelayBy(time.Minute),
		)
		if err != nil {
			s.logger.Errorf("error creating queue job: %s", err.Error())
			continue
		}

		jobs = append(jobs, &job)
	}

	return jobs
}

// PersistScrapes upserts the DHT source rows (seeders, leechers) for torrents
// that still exist.
func (s *DirectStore) PersistScrapes(ctx context.Context, scrapes []Scrape) (int, error) {
	if len(scrapes) == 0 {
		return 0, nil
	}

	q, err := s.dao.Get()
	if err != nil {
		return 0, err
	}

	// Only torrents that still exist: one may have been trimmed or removed
	// since it was scraped, and a single missing row would fail the whole
	// batch on the foreign key. (gorm ignores a Where on Create, so this
	// cannot be done inside the insert.)
	valuers := make([]driver.Valuer, 0, len(scrapes))
	for _, sc := range scrapes {
		valuers = append(valuers, sc.InfoHash)
	}

	var existing []protocol.ID
	if err := q.Torrent.WithContext(ctx).Where(q.Torrent.InfoHash.In(valuers...)).
		Pluck(q.Torrent.InfoHash, &existing); err != nil {
		return 0, err
	}

	exists := make(map[protocol.ID]struct{}, len(existing))
	for _, h := range existing {
		exists[h] = struct{}{}
	}

	srcs := make([]*model.TorrentsTorrentSource, 0, len(scrapes))
	seen := make(map[protocol.ID]struct{}, len(scrapes))

	for _, sc := range scrapes {
		if _, ok := seen[sc.InfoHash]; ok {
			continue
		}

		seen[sc.InfoHash] = struct{}{}

		if _, ok := exists[sc.InfoHash]; !ok {
			continue
		}
		srcs = append(srcs, &model.TorrentsTorrentSource{
			Source:   "dht",
			InfoHash: sc.InfoHash,
			Seeders:  model.NewNullUint(sc.Seeders),
			Leechers: model.NewNullUint(sc.Leechers),
		})
	}

	if len(srcs) == 0 {
		return 0, nil
	}

	if err := q.WithContext(ctx).TorrentsTorrentSource.Clauses(
		clause.OnConflict{
			Columns: []clause.Column{
				{Name: string(q.TorrentsTorrentSource.InfoHash.ColumnName())},
				{Name: string(q.TorrentsTorrentSource.Source.ColumnName())},
			},
			DoUpdates: clause.AssignmentColumns([]string{
				string(q.TorrentsTorrentSource.Seeders.ColumnName()),
				string(q.TorrentsTorrentSource.Leechers.ColumnName()),
				// sets to null, fixes torrents indexed before 0.8.0 with published_at
				// 0001-01-01 00:00:00+00:
				string(q.TorrentsTorrentSource.PublishedAt.ColumnName()),
				string(q.TorrentsTorrentSource.UpdatedAt.ColumnName()),
			}),
		},
	).CreateInBatches(srcs, 100); err != nil {
		return 0, err
	}

	return len(srcs), nil
}

func (s *DirectStore) Block(ctx context.Context, hashes []protocol.ID) error {
	if len(hashes) == 0 {
		return nil
	}

	bm, err := s.blockingManager.Get()
	if err != nil {
		return err
	}

	return bm.Block(ctx, hashes, false)
}

func (s *DirectStore) startMonitor() {
	if s.maxQueueDepth == 0 {
		return
	}

	s.monitorOnce.Do(func() {
		go s.runQueueDepthMonitor(s.baseCtx)
	})
}

// runQueueDepthMonitor refreshes the cached count of pending classifier jobs
// every 30 seconds, so PersistTorrents can gate new jobs without counting the
// queue on every batch. It starts with the first batch, so an install that
// never crawls never runs it. (M0.5)
func (s *DirectStore) runQueueDepthMonitor(ctx context.Context) {
	const interval = 30 * time.Second

	for {
		s.refreshQueueDepth(ctx)

		select {
		case <-ctx.Done():
			return
		case <-time.After(interval):
		}
	}
}

func (s *DirectStore) refreshQueueDepth(ctx context.Context) {
	q, err := s.dao.Get()
	if err != nil {
		return
	}

	count, err := q.WithContext(ctx).QueueJob.Where(
		q.QueueJob.Status.In(
			string(model.QueueJobStatusPending),
			string(model.QueueJobStatusRetry),
		),
	).Count()
	if err != nil {
		s.logger.Debugw("queue depth monitor: count failed", "error", err)
		return
	}

	s.queueDepth.Set(count)
	s.logger.Debugw("queue depth updated", "depth", count, "max", s.maxQueueDepth)
}
