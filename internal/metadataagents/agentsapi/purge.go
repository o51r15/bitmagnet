package agentsapi

import (
	"context"

	"github.com/bitmagnet-io/bitmagnet/internal/metadatabacklog"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"gorm.io/gorm"
)

// PurgeCounts is what a purge would remove.
type PurgeCounts struct {
	Content  int64 `json:"content"`  // titles stored from the agent
	Torrents int64 `json:"torrents"` // torrents matched to them
}

func countPurge(ctx context.Context, db *gorm.DB, source string) (PurgeCounts, error) {
	var c PurgeCounts
	if err := db.WithContext(ctx).Raw(`SELECT count(*) FROM content WHERE source = ?`, source).Scan(&c.Content).Error; err != nil {
		return c, err
	}

	err := db.WithContext(ctx).Raw(`SELECT count(DISTINCT info_hash) FROM torrent_contents WHERE content_source = ?`, source).Scan(&c.Torrents).Error

	return c, err
}

const purgeBatch = 10000

// purge unlinks every torrent matched by the agent, puts those torrents back
// in the lookup backlog, then deletes the agent's stored titles. The torrents
// themselves are kept. progress is called after each batch with the number
// of torrents done.
func purge(ctx context.Context, db *gorm.DB, backlog metadatabacklog.Store, source string, progress func(int64)) error {
	var done int64

	for {
		var hashes []protocol.ID

		if err := db.WithContext(ctx).Raw(`SELECT DISTINCT info_hash FROM torrent_contents
WHERE content_source = ? LIMIT ?`, source, purgeBatch).Scan(&hashes).Error; err != nil {
			return err
		}

		if len(hashes) == 0 {
			break
		}

		err := db.WithContext(ctx).Transaction(func(tx *gorm.DB) error {
			// An unmatched row for the same torrent and type may already exist;
			// it would collide with the unlinked one, so drop the matched copy.
			if err := tx.Exec(`DELETE FROM torrent_contents t
WHERE t.content_source = ? AND t.info_hash IN ?
  AND EXISTS (SELECT 1 FROM torrent_contents u
              WHERE u.info_hash = t.info_hash AND u.content_source IS NULL
                AND u.content_type IS NOT DISTINCT FROM t.content_type)`, source, hashes).Error; err != nil {
				return err
			}

			if err := tx.Exec(`UPDATE torrent_contents SET content_source = NULL, content_id = NULL, updated_at = now()
WHERE content_source = ? AND info_hash IN ?`, source, hashes).Error; err != nil {
				return err
			}

			return tx.Exec(`UPDATE torrent_hints SET content_source = NULL, content_id = NULL, updated_at = now()
WHERE content_source = ? AND info_hash IN ?`, source, hashes).Error
		})
		if err != nil {
			return err
		}

		if _, err := backlog.EnqueueHashes(ctx, hashes, metadatabacklog.ReasonRecheck); err != nil {
			return err
		}

		done += int64(len(hashes))
		progress(done)
	}

	// Hints pointing at the agent with no torrent content row left.
	if err := db.WithContext(ctx).Exec(`UPDATE torrent_hints SET content_source = NULL, content_id = NULL, updated_at = now()
WHERE content_source = ?`, source).Error; err != nil {
		return err
	}

	// Stored titles (their attributes and genre links go with them), then
	// genres the agent created.
	if err := db.WithContext(ctx).Exec(`DELETE FROM content WHERE source = ?`, source).Error; err != nil {
		return err
	}

	return db.WithContext(ctx).Exec(`DELETE FROM content_collections WHERE source = ?`, source).Error
}
