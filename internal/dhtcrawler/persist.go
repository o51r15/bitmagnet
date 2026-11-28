package dhtcrawler

import (
	"context"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol/metainfo"
	"github.com/prometheus/client_golang/prometheus"
)

// runPersistTorrents waits on the persistTorrents channel, builds torrent
// models in batches and hands them to the store. Once a batch is saved, its
// hashes go on the scrape channel to find the seeders/leechers.
func (c *crawler) runPersistTorrents(ctx context.Context) {
	for {
		select {
		case <-ctx.Done():
			return
		case is := <-c.persistTorrents.Out():
			torrents := make([]model.Torrent, 0, len(is))
			hashMap := make(map[protocol.ID]infoHashWithMetaInfo, len(is))

			for _, i := range is {
				if _, ok := hashMap[i.infoHash]; ok {
					continue
				}

				hashMap[i.infoHash] = i

				t, err := createTorrentModel(i.infoHash, i.metaInfo, c.savePieces, c.saveFilesThreshold)
				if err != nil {
					c.logger.Errorf("error creating torrent model: %s", err.Error())
					continue
				}

				torrents = append(torrents, t)
			}

			res, err := c.store.PersistTorrents(ctx, torrents)
			if err != nil {
				c.logger.Errorf("error persisting torrents: %s", err)
				continue
			}

			if res.SkippedStorageLimit > 0 {
				c.persistedTotal.With(prometheus.Labels{"entity": "SkippedStorageLimit"}).
					Add(float64(res.SkippedStorageLimit))
			}

			if res.Persisted == 0 {
				continue
			}

			c.persistedTotal.With(prometheus.Labels{"entity": "Torrent"}).Add(float64(res.Persisted))
			c.logger.Debugw("persisted torrents", "count", res.Persisted)

			for _, i := range hashMap {
				select {
				case <-ctx.Done():
					return
				case c.scrape.In() <- i.nodeHasPeersForHash:
				}
			}
		}
	}
}

func createTorrentModel(
	hash protocol.ID,
	info metainfo.Info,
	savePieces bool,
	saveFilesThreshold uint,
) (model.Torrent, error) {
	name := info.BestName()

	private := false
	if info.Private != nil {
		private = *info.Private
	}

	var filesCount model.NullUint

	filesStatus := model.FilesStatusSingle
	if len(info.Files) > 0 {
		filesStatus = model.FilesStatusMulti
		filesCount = model.NewNullUint(uint(len(info.Files)))
	}

	files := make([]model.TorrentFile, 0, min(int(saveFilesThreshold), len(info.Files)))

	// savedCount tracks real files saved — padding files must not consume
	// threshold slots since they are skipped. Original index i is preserved
	// for the Index field because torrent file indices are spec-meaningful.
	savedCount := 0
	for i, file := range info.Files {
		if savedCount >= int(saveFilesThreshold) {
			filesStatus = model.FilesStatusOverThreshold
			break
		}

		// Exclude BEP-47 padding files (PR #458).
		displayPath := file.DisplayPath(&info)
		if len(displayPath) >= 5 && displayPath[:5] == ".pad/" {
			continue
		}

		files = append(files, model.TorrentFile{
			InfoHash: hash,
			Index:    uint(i),
			Path:     displayPath,
			Size:     uint(file.Length),
		})
		savedCount++
	}

	var pieces model.TorrentPieces
	if savePieces {
		pieces = model.TorrentPieces{
			InfoHash:    hash,
			PieceLength: info.PieceLength,
			Pieces:      info.Pieces,
		}
	}

	return model.Torrent{
		InfoHash:    hash,
		Name:        name,
		Size:        uint(info.TotalLength()),
		Private:     private,
		Pieces:      pieces,
		Files:       files,
		FilesStatus: filesStatus,
		FilesCount:  filesCount,
		Sources: []model.TorrentsTorrentSource{
			{
				Source:   "dht",
				InfoHash: hash,
			},
		},
	}, nil
}

const classifyBatchSize = 100

// runPersistSources waits on the persistSources channel for scraped torrents,
// and hands seeder/leecher counts to the store in batches.
func (c *crawler) runPersistSources(ctx context.Context) {
	for {
		select {
		case <-ctx.Done():
			return
		case scrapes := <-c.persistSources.Out():
			batch := make([]Scrape, 0, len(scrapes))
			for _, s := range scrapes {
				batch = append(batch, scrapeOf(s))
			}

			n, err := c.store.PersistScrapes(ctx, batch)
			if err != nil {
				c.logger.Errorf("error persisting torrent sources: %s", err.Error())
				continue
			}

			c.persistedTotal.With(prometheus.Labels{"entity": "TorrentsTorrentSource"}).Add(float64(n))
			c.logger.Debugw("persisted torrent sources", "count", n)
		}
	}
}

func scrapeOf(result infoHashWithScrape) Scrape {
	return Scrape{
		InfoHash: result.infoHash,
		Seeders:  uint(result.bfsd.ApproximatedSize()),
		Leechers: uint(result.bfpe.ApproximatedSize()),
	}
}
