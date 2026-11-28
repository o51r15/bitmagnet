package metadataagents

import (
	"github.com/bitmagnet-io/bitmagnet/internal/tmdb"
	"go.uber.org/zap"
)

// NewTMDBOnlyChain returns a chain with just the built-in TMDB agent and no
// database behind it, for tests and tools.
func NewTMDBOnlyChain(client tmdb.Client) *Chain {
	c := NewChain(Store{}, func() (tmdb.Client, error) { return client, nil }, nil, zap.NewNop().Sugar())
	row := Row{ID: 1, Kind: KindTMDB, Name: "TMDB", Source: "tmdb", ContentTypes: "movie,tv_show,xxx", Enabled: true}
	c.agents = []*liveAgent{{row: row, searcher: tmdbSearcher{client: c.tmdb}}}
	c.loaded = true
	c.day = today()

	return c
}
