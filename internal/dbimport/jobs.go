package dbimport

import (
	"context"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"gorm.io/gorm"
)

// Job phases.
const (
	PhaseImporting = "importing"
	PhaseComplete  = "complete"
	PhaseFailed    = "failed"
	PhaseCancelled = "cancelled"
	PhaseRemoving  = "removing"
	PhaseRemoved   = "removed"
)

// Job is one database import, kept as history.
type Job struct {
	ID         string     `gorm:"column:id;primaryKey" json:"id"`
	Source     string     `gorm:"column:source" json:"source"`
	SourceName string     `gorm:"column:source_name" json:"sourceName"`
	FileName   string     `gorm:"column:file_name" json:"fileName"`
	Format     string     `gorm:"column:format" json:"format"`
	Table      string     `gorm:"column:table_name" json:"table"`
	Phase      string     `gorm:"column:phase" json:"phase"`
	BytesTotal int64      `gorm:"column:bytes_total" json:"bytesTotal"`
	BytesRead  int64      `gorm:"column:bytes_read" json:"bytesRead"`
	Imported   int64      `gorm:"column:imported" json:"imported"`
	Merged     int64      `gorm:"column:merged" json:"merged"`
	Failed     int64      `gorm:"column:failed" json:"failed"`
	Skipped    int64      `gorm:"column:skipped" json:"skipped"`
	Warning    string     `gorm:"column:warning" json:"warning,omitempty"`
	Error      string     `gorm:"column:error" json:"error,omitempty"`
	Removed    int64      `gorm:"column:removed" json:"removed"`
	StartedAt  time.Time  `gorm:"column:started_at" json:"startedAt"`
	FinishedAt *time.Time `gorm:"column:finished_at" json:"finishedAt,omitempty"`
}

func (Job) TableName() string { return "import_jobs" }

// Running reports whether the job is still working.
func (j Job) Running() bool { return j.Phase == PhaseImporting || j.Phase == PhaseRemoving }

type jobStore struct {
	db lazy.Lazy[*gorm.DB]
}

func (s jobStore) save(ctx context.Context, j Job) error {
	db, err := s.db.Get()
	if err != nil {
		return err
	}

	return db.WithContext(ctx).Save(&j).Error
}

func (s jobStore) list(ctx context.Context, limit int) ([]Job, error) {
	db, err := s.db.Get()
	if err != nil {
		return nil, err
	}

	var jobs []Job
	err = db.WithContext(ctx).Order("started_at DESC").Limit(limit).Find(&jobs).Error

	return jobs, err
}

// interrupted marks jobs left running by a restart.
func (s jobStore) interrupted(ctx context.Context) error {
	db, err := s.db.Get()
	if err != nil {
		return err
	}

	return db.WithContext(ctx).Exec(`UPDATE import_jobs
SET phase = CASE WHEN phase = 'removing' THEN 'complete' ELSE 'failed' END,
    error = CASE WHEN phase = 'removing' THEN 'removal was interrupted by a restart; start it again'
                 ELSE 'interrupted by a restart; rows saved before that point were kept' END,
    finished_at = now()
WHERE phase IN ('importing', 'removing')`).Error
}

// ImportSource is a source that holds imported torrents, with or without a
// job in the history (imports made before history existed have none).
type ImportSource struct {
	Source string `json:"source"`
	Name   string `json:"name"`
}

func (s jobStore) sources(ctx context.Context) ([]ImportSource, error) {
	db, err := s.db.Get()
	if err != nil {
		return nil, err
	}

	var out []ImportSource
	err = db.WithContext(ctx).Raw(`SELECT key AS source, name FROM torrent_sources
WHERE key LIKE 'import-%' ORDER BY name`).Scan(&out).Error

	return out, err
}

// RemovalCounts previews what removing an import would do.
type RemovalCounts struct {
	Links int64 `json:"links"` // torrents linked to the source
	// of those, also known from another source and so kept; estimated from
	// a sample when there are many
	Shared    int64 `json:"shared"`
	Estimated bool  `json:"estimated"`
}

const removalSample = 20000

func (s jobStore) countRemoval(ctx context.Context, source string) (RemovalCounts, error) {
	db, err := s.db.Get()
	if err != nil {
		return RemovalCounts{}, err
	}

	var c RemovalCounts
	if err := db.WithContext(ctx).Raw(`SELECT count(*) FROM torrents_torrent_sources WHERE source = ?`, source).
		Scan(&c.Links).Error; err != nil {
		return c, err
	}

	var sample struct {
		N      int64
		Shared int64
	}

	err = db.WithContext(ctx).Raw(`SELECT count(*) AS n,
  count(*) FILTER (WHERE EXISTS (SELECT 1 FROM torrents_torrent_sources o
                                 WHERE o.info_hash = s.info_hash AND o.source <> ?)) AS shared
FROM (SELECT info_hash FROM torrents_torrent_sources WHERE source = ? LIMIT ?) s`,
		source, source, removalSample).Scan(&sample).Error
	if err != nil || sample.N == 0 {
		return c, err
	}

	c.Shared = sample.Shared
	if c.Links > sample.N {
		c.Estimated = true
		c.Shared = sample.Shared * c.Links / sample.N
	}

	return c, nil
}

const removeBatch = 10000

// remove deletes a source's links in batches, and each torrent that no other
// source knows. progress gets running totals.
func (s jobStore) remove(ctx context.Context, source string, progress func(links, deleted int64)) (int64, int64, error) {
	db, err := s.db.Get()
	if err != nil {
		return 0, 0, err
	}

	var links, deleted int64

	for {
		if err := ctx.Err(); err != nil {
			return links, deleted, err
		}

		var hashes []protocol.ID

		err := db.WithContext(ctx).Transaction(func(tx *gorm.DB) error {
			if err := tx.Raw(`DELETE FROM torrents_torrent_sources
WHERE source = ? AND info_hash IN (
  SELECT info_hash FROM torrents_torrent_sources WHERE source = ? LIMIT ?
) RETURNING info_hash`, source, source, removeBatch).Scan(&hashes).Error; err != nil {
				return err
			}

			if len(hashes) == 0 {
				return nil
			}

			res := tx.Exec(`DELETE FROM torrents t WHERE t.info_hash IN ?
AND NOT EXISTS (SELECT 1 FROM torrents_torrent_sources o WHERE o.info_hash = t.info_hash)`, hashes)
			if res.Error != nil {
				return res.Error
			}

			deleted += res.RowsAffected

			return nil
		})
		if err != nil {
			return links, deleted, err
		}

		if len(hashes) == 0 {
			break
		}

		links += int64(len(hashes))
		progress(links, deleted)
	}

	err = db.WithContext(ctx).Exec(`DELETE FROM torrent_sources t WHERE key = ?
AND NOT EXISTS (SELECT 1 FROM torrents_torrent_sources s WHERE s.source = t.key)`, source).Error

	return links, deleted, err
}
