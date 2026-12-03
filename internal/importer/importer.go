package importer

import (
	"bytes"
	"context"
	"database/sql"
	"errors"
	"slices"
	"strings"
	"sync"
	"time"
	"unicode/utf8"

	"github.com/bitmagnet-io/bitmagnet/internal/classifier"
	"github.com/bitmagnet-io/bitmagnet/internal/database/dao"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/processor"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"gorm.io/gorm/clause"
)

type Importer interface {
	New(ctx context.Context, info Info) ActiveImport
}

type Item struct {
	Source          string
	SourceName      string // display name; falls back to Source if empty
	InfoHash        protocol.ID
	Name            string
	Size            uint
	Private         bool
	ContentType     model.NullContentType
	ContentSource   model.NullString
	ContentID       model.NullString
	Title           model.NullString
	ReleaseDate     model.Date
	ReleaseYear     model.Year
	Episodes        model.Episodes
	VideoResolution model.NullVideoResolution
	VideoSource     model.NullVideoSource
	VideoCodec      model.NullVideoCodec
	Video3D         model.NullVideo3D
	VideoModifier   model.NullVideoModifier
	ReleaseGroup    model.NullString
	PublishedAt     time.Time
}

type Info struct {
	ID              string
	ClassifierFlags classifier.Flags
	// NameOnly sends the torrents to the import_classify queue: classified
	// from their names with no outside API calls; the metadata backlog does
	// the lookups later. Used by database imports.
	NameOnly bool
}

type importer struct {
	dao         *dao.Query
	bufferSize  uint
	maxWaitTime time.Duration
}

var ErrImportClosed = errors.New("import closed")

func (i importer) New(ctx context.Context, info Info) ActiveImport {
	ai := &activeImport{
		importer:        i,
		wg:              &sync.WaitGroup{},
		mutex:           &sync.RWMutex{},
		info:            info,
		itemChan:        make(chan Item),
		importedSources: make(map[string]struct{}),
	}
	ai.run(ctx)

	return ai
}

type ActiveImport interface {
	Import(items ...Item) error
	Drain()
	Closed() bool
	Close() error
	Err() error
}

type ImportItemsError struct {
	Items []Item
	Err   error
}

type ImportErrors []ImportItemsError

func (ImportErrors) Error() string {
	return "one or more items failed to import"
}

func (e ImportErrors) IsNil() bool {
	return len(e) == 0
}

func (e ImportErrors) OrNil() error {
	if e.IsNil() {
		return nil
	}

	return e
}

func (e ImportItemsError) Error() string {
	return e.Err.Error()
}

type activeImport struct {
	importer
	wg              *sync.WaitGroup
	stopped         bool
	mutex           *sync.RWMutex
	ctx             context.Context
	stop            context.CancelFunc
	info            Info
	itemChan        chan Item
	itemBuffer      []Item
	importedSources map[string]struct{}
	errors          ImportErrors
	// written counts rows saved; merged counts repeats folded into another
	// row of the same batch. Both are guarded by mutex.
	written int64
	merged  int64
}

// Stats reports rows saved and repeats merged so far. Callers that need it
// (the database import) type-assert for it; ActiveImport stays unchanged.
func (i *activeImport) Stats() (written, merged int64) {
	i.mutex.RLock()
	defer i.mutex.RUnlock()

	return i.written, i.merged
}

func (i *activeImport) run(ctx context.Context) {
	i.mutex.Lock()
	go (func() {
		iCtx, cancel := context.WithCancel(ctx)
		defer cancel()
		i.ctx = iCtx
		i.stop = cancel
		i.mutex.Unlock()
		for {
			select {
			case <-iCtx.Done():
				_ = i.Close()
				return
			case item, ok := <-i.itemChan:
				if !ok {
					return
				}
				go i.buffer(item)
			case <-time.After(i.maxWaitTime):
				go i.flush()
			}
		}
	})()
}

func (i *activeImport) buffer(item Item) {
	defer i.wg.Done()
	i.mutex.Lock()
	defer i.mutex.Unlock()

	i.itemBuffer = append(i.itemBuffer, item)
	if len(i.itemBuffer) >= int(i.bufferSize) {
		i.flushLocked()
	}
}

func (i *activeImport) flush() {
	i.mutex.Lock()
	defer i.mutex.Unlock()
	i.flushLocked()
}

func (i *activeImport) flushLocked() {
	if len(i.itemBuffer) == 0 {
		return
	}

	unique := dedupeItems(i.itemBuffer)
	i.merged += int64(len(i.itemBuffer) - len(unique))

	err := i.persistItems(unique...)
	if err == nil {
		i.written += int64(len(unique))
	} else if len(unique) > 1 && i.ctx != nil && i.ctx.Err() == nil {
		// One bad row refuses the whole batch: retry row by row so only the
		// rows the database really refuses are lost.
		var (
			refused  []Item
			firstErr error
		)

		for _, item := range unique {
			if rowErr := i.persistItems(item); rowErr != nil {
				refused = append(refused, item)

				if firstErr == nil {
					firstErr = rowErr
				}
			} else {
				i.written++
			}
		}

		if len(refused) > 0 {
			i.errors = append(i.errors, ImportItemsError{Items: refused, Err: firstErr})
		}
	} else {
		i.errors = append(i.errors, ImportItemsError{Items: unique, Err: err})
	}

	i.itemBuffer = make([]Item, 0, i.bufferSize)
}

// dedupeItems keeps the last item for each (source, info hash). Postgres
// rejects a whole INSERT ... ON CONFLICT DO UPDATE when two of its rows hit
// the same key, so one repeated torrent in a batch used to lose the batch.
func dedupeItems(items []Item) []Item {
	type key struct {
		source string
		hash   protocol.ID
	}

	last := make(map[key]int, len(items))
	for idx, item := range items {
		last[key{item.Source, item.InfoHash}] = idx
	}

	if len(last) == len(items) {
		return items
	}

	out := make([]Item, 0, len(last))
	for idx, item := range items {
		if last[key{item.Source, item.InfoHash}] == idx {
			out = append(out, item)
		}
	}

	return out
}

// persistItems expects items already passed through dedupeItems.
func (i *activeImport) persistItems(items ...Item) error {
	var sources []*model.TorrentSource

	sourcesMap := make(map[string]struct{})
	torrents := make([]*model.Torrent, 0, len(items))
	torrentsTorrentSources := make([]*model.TorrentsTorrentSource, 0, len(items))
	torrentHints := make([]*model.TorrentHint, 0, len(items))
	infoHashes := make([]protocol.ID, 0, len(items))
	torrentSeen := make(map[protocol.ID]struct{}, len(items))
	hintAt := make(map[protocol.ID]int)

	for _, item := range items {
		if _, ok1 := i.importedSources[item.Source]; !ok1 {
			if _, ok2 := sourcesMap[item.Source]; !ok2 {
				sourceName := item.SourceName
				if sourceName == "" {
					sourceName = item.Source
				}
				sources = append(sources, &model.TorrentSource{
					Key:  item.Source,
					Name: sourceName,
				})
				sourcesMap[item.Source] = struct{}{}
			}
		}

		torrent := createTorrentModel(i.info, item)

		for _, s := range torrent.Sources {
			src := s
			torrentsTorrentSources = append(torrentsTorrentSources, &src)
		}

		// The same hash can arrive from two sources in one batch: each source
		// link is kept, but the torrent and its hint are written once (the
		// hint from the last item that has one).
		if !torrent.Hint.IsNil() {
			hint := torrent.Hint
			if at, seen := hintAt[item.InfoHash]; seen {
				torrentHints[at] = &hint
			} else {
				hintAt[item.InfoHash] = len(torrentHints)
				torrentHints = append(torrentHints, &hint)
			}
		}

		if _, seen := torrentSeen[item.InfoHash]; seen {
			continue
		}

		torrentSeen[item.InfoHash] = struct{}{}
		torrent.Hint = model.TorrentHint{}
		torrent.Sources = nil
		torrents = append(torrents, &torrent)
		infoHashes = append(infoHashes, item.InfoHash)
	}

	sortForInsert(sources, torrents, torrentHints, torrentsTorrentSources)

	newJob := processor.NewQueueJob
	if i.info.NameOnly {
		newJob = processor.NewImportQueueJob
	}

	job, jobErr := newJob(processor.MessageParams{
		InfoHashes:      infoHashes,
		ClassifierFlags: i.info.ClassifierFlags,
	}, model.QueueJobPriority(20))
	if jobErr != nil {
		return jobErr
	}

	return i.dao.Transaction(func(tx *dao.Query) error {
		if len(sources) > 0 {
			if createSourcesErr := tx.TorrentSource.WithContext(i.ctx).Clauses(clause.OnConflict{
				Columns:   []clause.Column{{Name: "key"}},
				DoUpdates: clause.AssignmentColumns([]string{"name"}),
			}).CreateInBatches(sources, 100); createSourcesErr != nil {
				return createSourcesErr
			}

			for _, s := range sources {
				i.importedSources[s.Key] = struct{}{}
			}
		}

		if createTorrentsErr := tx.Torrent.WithContext(i.ctx).Clauses(clause.OnConflict{
			DoNothing: true,
		}).CreateInBatches(torrents, 100); createTorrentsErr != nil {
			return createTorrentsErr
		}

		if len(torrentHints) > 0 {
			if createTorrentHintsErr := tx.TorrentHint.WithContext(i.ctx).Clauses(clause.OnConflict{
				UpdateAll: true,
			}).CreateInBatches(torrentHints, 100); createTorrentHintsErr != nil {
				return createTorrentHintsErr
			}
		}

		if createTorrentsTorrentSourcesErr := tx.TorrentsTorrentSource.WithContext(i.ctx).Clauses(clause.OnConflict{
			UpdateAll: true,
		}).CreateInBatches(torrentsTorrentSources, 100); createTorrentsTorrentSourcesErr != nil {
			return createTorrentsTorrentSourcesErr
		}

		// A job's fingerprint is a hash of its payload (the info-hash set).
		// The partial unique index queue_jobs_fingerprint_idx forbids a second
		// pending/retry job with the same fingerprint. When the same hashes are
		// re-imported while a prior job is still pending (boundary re-imports,
		// overlapping sources, or repeated startup crawls), a plain Create fails
		// and rolls back the ENTIRE batch — losing the torrent writes too.
		// DoNothing turns a duplicate into a skip: the existing pending job will
		// process those hashes. Mirrors the OnConflict clauses used above.
		return tx.QueueJob.Clauses(clause.OnConflict{DoNothing: true}).Create(&job)
	})
}

// cleanName removes what Postgres refuses in text: NUL bytes and invalid
// UTF-8.
func cleanName(s string) string {
	if strings.IndexByte(s, 0) >= 0 {
		s = strings.ReplaceAll(s, "\x00", "")
	}

	if !utf8.ValidString(s) {
		s = strings.ToValidUTF8(s, "")
	}

	return s
}

func createTorrentModel(info Info, item Item) model.Torrent {
	t := model.Torrent{
		InfoHash:    item.InfoHash,
		Name:        cleanName(item.Name),
		Size:        item.Size,
		Private:     item.Private,
		FilesStatus: model.FilesStatusNoInfo,
		Sources: []model.TorrentsTorrentSource{
			{
				InfoHash: item.InfoHash,
				Source:   item.Source,
				ImportID: model.NewNullString(info.ID),
				PublishedAt: sql.NullTime{
					Time:  item.PublishedAt,
					Valid: !item.PublishedAt.IsZero(),
				},
			},
		},
	}
	if item.ContentType.Valid {
		t.Hint = model.TorrentHint{
			InfoHash:        item.InfoHash,
			ContentType:     item.ContentType.ContentType,
			ContentSource:   item.ContentSource,
			ContentID:       item.ContentID,
			Title:           item.Title,
			ReleaseYear:     item.ReleaseYear,
			Episodes:        item.Episodes,
			VideoResolution: item.VideoResolution,
			VideoSource:     item.VideoSource,
			VideoCodec:      item.VideoCodec,
			Video3D:         item.Video3D,
			VideoModifier:   item.VideoModifier,
			ReleaseGroup:    item.ReleaseGroup,
		}
	}

	return t
}

func (i *activeImport) Import(items ...Item) error {
	i.mutex.Lock()
	defer i.mutex.Unlock()

	if i.stopped {
		return ErrImportClosed
	}

	i.wg.Add(len(items))

	for _, item := range items {
		i.itemChan <- item
	}

	return nil
}

func (i *activeImport) Drain() {
	i.wg.Wait()
}

func (i *activeImport) Err() error {
	i.mutex.RLock()
	defer i.mutex.RUnlock()

	return i.errors.OrNil()
}

func (i *activeImport) ImportErrors() ImportErrors {
	i.mutex.RLock()
	defer i.mutex.RUnlock()

	return i.errors
}

func (i *activeImport) Closed() bool {
	i.mutex.RLock()
	defer i.mutex.RUnlock()

	return i.stopped
}

func (i *activeImport) Close() error {
	i.mutex.Lock()
	defer i.mutex.Unlock()
	i.flushLocked()

	if !i.stopped {
		i.stopped = true
		i.stop()
		close(i.itemChan)
	}

	return i.errors.OrNil()
}

// sortForInsert puts every row in key order before the transaction. Imports
// run concurrently (one per indexer, plus RSS and database imports), often with
// the same torrents; written in arrival order, two of them could each hold a
// row the other was waiting for, and Postgres aborted one as a deadlock. In one
// fixed order a transaction can only wait on rows ahead of everything it holds.
func sortForInsert(
	sources []*model.TorrentSource,
	torrents []*model.Torrent,
	hints []*model.TorrentHint,
	links []*model.TorrentsTorrentSource,
) {
	slices.SortFunc(sources, func(a, b *model.TorrentSource) int {
		return strings.Compare(a.Key, b.Key)
	})
	slices.SortFunc(torrents, func(a, b *model.Torrent) int {
		return bytes.Compare(a.InfoHash[:], b.InfoHash[:])
	})
	slices.SortFunc(hints, func(a, b *model.TorrentHint) int {
		return bytes.Compare(a.InfoHash[:], b.InfoHash[:])
	})
	slices.SortFunc(links, func(a, b *model.TorrentsTorrentSource) int {
		if c := bytes.Compare(a.InfoHash[:], b.InfoHash[:]); c != 0 {
			return c
		}

		return strings.Compare(a.Source, b.Source)
	})
}
