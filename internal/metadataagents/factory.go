package metadataagents

import (
	"context"
	"os"
	"sync"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/titlematch"
	"github.com/bitmagnet-io/bitmagnet/internal/tmdb"
	"go.uber.org/fx"
	"go.uber.org/zap"
	"gorm.io/gorm"
)

// Config holds the settings shared by all agents.
type Config struct {
	MatchStrictness int `yaml:"match_strictness" desc:"How closely a title from a metadata service must agree with the torrent's title, in percent (50 to 100); lower finds more matches and more wrong ones" ui:"extras" reload:"live"`
}

func NewDefaultConfig() Config {
	return Config{MatchStrictness: titlematch.DefaultStrictness}
}

// warnRemoved tells people who still configure OMDb or ThePornDB that those
// integrations are gone, and what replaces them.
func warnRemoved(logger *zap.SugaredLogger) {
	for _, name := range []string{"OMDB_API_KEY", "OMDB_APIKEY", "OMDB_ENABLED", "TPDB_API_KEY", "TPDB_APIKEY", "TPDB_ENABLED"} {
		if v := os.Getenv(name); v != "" && v != "false" {
			logger.Warnw("OMDb and ThePornDB support was removed; this setting is ignored. "+
				"Add a Plex-format metadata server under Settings > Metadata instead.", "variable", name)
		}
	}
}

// SetConfigFunc applies new agent settings without a restart.
type SetConfigFunc func(Config)

type Params struct {
	fx.In
	Config     Config
	TmdbConfig tmdb.Config
	TmdbClient lazy.Lazy[tmdb.Client]
	DB         lazy.Lazy[*gorm.DB]
	Logger     *zap.SugaredLogger
	Lifecycle  fx.Lifecycle
	// Holds the database pool open until the chain has saved its counters on
	// stop; without it the pool could close first ("closed pool").
	PgxPoolWait *sync.WaitGroup `name:"pgx_pool_wait" optional:"true"`
}

type Result struct {
	fx.Out
	Store       Store
	Chain       *Chain
	SetConfigFn SetConfigFunc `name:"metadata_agents_set_config"`
}

func New(p Params) Result {
	titlematch.SetStrictness(p.Config.MatchStrictness)

	warnRemoved(p.Logger)

	store := Store{DB: p.DB}
	tmdbOn := p.TmdbConfig.Enabled
	chain := NewChain(store, p.TmdbClient.Get, func() bool { return tmdbOn }, p.Logger.Named("metadata_agents"))

	if p.PgxPoolWait != nil {
		p.PgxPoolWait.Add(1)
	}

	p.Lifecycle.Append(fx.Hook{
		OnStop: func(context.Context) error {
			if p.PgxPoolWait != nil {
				defer p.PgxPoolWait.Done()
			}

			chain.Close()

			return nil
		},
	})

	return Result{
		Store: store,
		Chain: chain,
		SetConfigFn: func(c Config) {
			titlematch.SetStrictness(c.MatchStrictness)
		},
	}
}
