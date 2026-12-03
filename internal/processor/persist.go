package processor

import (
	"bytes"
	"cmp"
	"context"
	"database/sql/driver"
	"slices"
	"strings"

	"github.com/bitmagnet-io/bitmagnet/internal/database/dao"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/bitmagnet-io/bitmagnet/internal/slice"
	"gorm.io/gorm/clause"
)

type persistPayload struct {
	torrentContents  []model.TorrentContent
	deleteIDs        []string
	deleteInfoHashes []protocol.ID
	addTags          map[protocol.ID]map[string]struct{}
}

func (c processor) persist(ctx context.Context, payload persistPayload) error {
	contentsMap := make(map[model.ContentRef]struct{}, len(payload.torrentContents))
	contentsPtr := make([]*model.Content, 0, len(payload.torrentContents))
	torrentContentsPtr := make([]*model.TorrentContent, 0, len(payload.torrentContents))
	torrentTagsPtr := make([]*model.TorrentTag, 0, len(payload.addTags))

	for _, tc := range payload.torrentContents {
		tcCopy := tc
		tcCopy.Torrent = model.Torrent{}

		if tcCopy.ContentID.Valid && tcCopy.Content.CreatedAt.IsZero() {
			contentRef := tcCopy.Content.Ref()
			if _, ok := contentsMap[contentRef]; !ok {
				contentsMap[contentRef] = struct{}{}
				contentCopy := tcCopy.Content
				contentsPtr = append(contentsPtr, &contentCopy)
			}
		}

		tcCopy.Content = model.Content{}
		torrentContentsPtr = append(torrentContentsPtr, &tcCopy)
	}

	for infoHash, tags := range payload.addTags {
		for tag := range tags {
			torrentTagsPtr = append(torrentTagsPtr, &model.TorrentTag{
				InfoHash: infoHash,
				Name:     tag,
			})
		}
	}

	sortForPersist(contentsPtr, torrentContentsPtr, torrentTagsPtr, payload.deleteInfoHashes)

	if len(payload.deleteInfoHashes) > 0 {
		if blockErr := c.blockingManager.Block(ctx, payload.deleteInfoHashes, false); blockErr != nil {
			return blockErr
		}
	}

	return c.dao.Transaction(func(tx *dao.Query) error {
		if len(contentsPtr) > 0 {
			if createContentErr := tx.Content.WithContext(ctx).Clauses(
				clause.OnConflict{
					UpdateAll: true,
				}).CreateInBatches(contentsPtr, 100); createContentErr != nil {
				return createContentErr
			}
		}

		if len(payload.deleteIDs) > 0 {
			if _, deleteErr := tx.TorrentContent.WithContext(ctx).Where(
				c.dao.TorrentContent.ID.In(payload.deleteIDs...),
			).Delete(); deleteErr != nil {
				return deleteErr
			}
		}

		if len(torrentContentsPtr) > 0 {
			if createErr := tx.TorrentContent.WithContext(ctx).Clauses(
				clause.OnConflict{
					UpdateAll: true,
				},
			).CreateInBatches(torrentContentsPtr, 100); createErr != nil {
				return createErr
			}
		}

		if len(torrentTagsPtr) > 0 {
			if createErr := tx.TorrentTag.WithContext(ctx).Clauses(
				clause.OnConflict{
					DoNothing: true,
				},
			).CreateInBatches(torrentTagsPtr, 100); createErr != nil {
				return createErr
			}
		}

		if len(payload.deleteInfoHashes) > 0 {
			valuers := slice.Map(payload.deleteInfoHashes, func(infoHash protocol.ID) driver.Valuer {
				return infoHash
			})

			if _, deleteErr := tx.Torrent.WithContext(ctx).Where(
				c.dao.Torrent.InfoHash.In(valuers...),
			).Delete(); deleteErr != nil {
				return deleteErr
			}
		}

		return nil
	})
}

// sortForPersist puts every row in key order before the transaction. Jobs
// run concurrently and often share content (the same show for many episodes)
// and torrents; written in classification order (and tags in map order, which
// is random), two jobs could each hold a row the other needed: a deadlock. In
// one fixed order a transaction only ever waits on rows ahead of those it holds.
func sortForPersist(
	contents []*model.Content,
	torrentContents []*model.TorrentContent,
	tags []*model.TorrentTag,
	deleteInfoHashes []protocol.ID,
) {
	slices.SortFunc(contents, func(a, b *model.Content) int {
		return cmp.Or(
			strings.Compare(a.Type.String(), b.Type.String()),
			strings.Compare(a.Source, b.Source),
			strings.Compare(a.ID, b.ID),
		)
	})
	slices.SortFunc(torrentContents, func(a, b *model.TorrentContent) int {
		return cmp.Or(
			bytes.Compare(a.InfoHash[:], b.InfoHash[:]),
			strings.Compare(a.ID, b.ID),
			strings.Compare(a.ContentType.ContentType.String(), b.ContentType.ContentType.String()),
			strings.Compare(a.ContentSource.String, b.ContentSource.String),
			strings.Compare(a.ContentID.String, b.ContentID.String),
		)
	})
	slices.SortFunc(tags, func(a, b *model.TorrentTag) int {
		return cmp.Or(
			bytes.Compare(a.InfoHash[:], b.InfoHash[:]),
			strings.Compare(a.Name, b.Name),
		)
	})
	slices.SortFunc(deleteInfoHashes, func(a, b protocol.ID) int {
		return bytes.Compare(a[:], b[:])
	})
}
