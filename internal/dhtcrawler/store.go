package dhtcrawler

import (
	"context"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
)

// Store is everything the crawler needs from the main install. The crawler
// itself only talks to the DHT; deciding what to fetch and writing what it
// found goes through a Store. DirectStore uses the database (the main's own
// crawler); a remote DHT node uses a Store that calls the main's node API.
type Store interface {
	// Triage says, for each hash, whether to fetch its meta info, refresh its
	// seeders and leechers, or leave it alone. Hashes missing from the result
	// are left alone (already known and fresh, or blocked).
	Triage(ctx context.Context, hashes []protocol.ID) (map[protocol.ID]TriageAction, error)
	// PersistTorrents saves new torrents with their files, sources and pieces,
	// and queues them for classification.
	PersistTorrents(ctx context.Context, torrents []model.Torrent) (PersistResult, error)
	// PersistScrapes saves seeder and leecher counts for known torrents.
	PersistScrapes(ctx context.Context, scrapes []Scrape) (int, error)
	// Block adds hashes whose meta info failed the banning check to the block
	// list, so no crawler asks for them again.
	Block(ctx context.Context, hashes []protocol.ID) error
}

type TriageAction int

const (
	TriageSkip TriageAction = iota
	TriageGetPeers
	TriageScrape
)

func (a TriageAction) String() string {
	switch a {
	case TriageGetPeers:
		return "get_peers"
	case TriageScrape:
		return "scrape"
	default:
		return "skip"
	}
}

// PersistResult reports what happened to a batch of torrents.
type PersistResult struct {
	// Persisted is the number of torrents written.
	Persisted int
	// SkippedStorageLimit is the number dropped because the database is full.
	SkippedStorageLimit int
}

// Scrape is a seeder and leecher count for one torrent.
type Scrape struct {
	InfoHash protocol.ID
	Seeders  uint
	Leechers uint
}
