package dhtcrawler

import (
	"context"

	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
)

// runInfoHashTriage receives discovered hashes on the infoHashTriage channel,
// asks the store what to do with each, and forwards them: to getPeers to fetch
// the meta info, to scrape to refresh seeders/leechers, or nowhere. The rules
// live in the store (see DirectStore.Triage) so a remote node and the main's
// own crawler follow the same ones.
func (c *crawler) runInfoHashTriage(ctx context.Context) {
	for {
		select {
		case <-ctx.Done():
			return
		case reqs := <-c.infoHashTriage.Out():
			allHashes := make([]protocol.ID, 0, len(reqs))

			reqMap := make(map[protocol.ID]nodeHasPeersForHash, len(reqs))
			for _, r := range reqs {
				if _, ok := reqMap[r.infoHash]; ok {
					continue
				}

				allHashes = append(allHashes, r.infoHash)
				reqMap[r.infoHash] = r
			}

			actions, err := c.store.Triage(ctx, allHashes)
			if err != nil {
				c.logger.Errorf("failed to triage infohashes: %s", err.Error())
				break
			}

			for h, a := range actions {
				r, ok := reqMap[h]
				if !ok {
					continue
				}

				var out chan<- nodeHasPeersForHash

				switch a {
				case TriageGetPeers:
					out = c.getPeers.In()
				case TriageScrape:
					out = c.scrape.In()
				default:
					continue
				}

				select {
				case <-ctx.Done():
					return
				case out <- r:
				}
			}
		}
	}
}
