package prowlarr

import (
	"context"

	"github.com/bitmagnet-io/bitmagnet/internal/config"
	"github.com/bitmagnet-io/bitmagnet/internal/httpserver"
	"github.com/bitmagnet-io/bitmagnet/internal/importer"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/worker"
	"go.uber.org/fx"
	"go.uber.org/zap"
	"gorm.io/gorm"
)

type Params struct {
	fx.In
	Config     Config
	Resolved   config.ResolvedConfig
	HTTPConfig httpserver.Config
	DB         lazy.Lazy[*gorm.DB]
	Importer   lazy.Lazy[importer.Importer]
	Logger     *zap.SugaredLogger
}

type Result struct {
	fx.Out
	Worker     worker.Worker `group:"workers"`
	CrawlNowFn CrawlNowFunc  `name:"prowlarr_crawl_now"`
	Manager    Manager
}

func New(p Params) Result {
	logger := p.Logger.Named("prowlarr")
	self := newSelfDetector(p.Config.SelfURL, p.HTTPConfig.LocalAddress)
	store := NewStore(p.DB)

	c := &crawler{
		config:      p.Config,
		connFromEnv: fromEnv(p.Resolved, "url") && fromEnv(p.Resolved, "api_key"),
		store:       store,
		db:          p.DB,
		imp:         p.Importer,
		logger:      logger,
		triggerChan: make(chan int, 10),
		stopped:     make(chan struct{}),
		inflight:    make(map[int]bool),
		self:        self,
		prober:      newProber(store, self, logger),
	}
	c.crawlFn = c.crawlSpec
	c.rec = newReconciler(c)

	return Result{
		Worker: worker.NewWorker(
			"prowlarr_crawler",
			fx.Hook{
				OnStart: func(context.Context) error {
					// Always start: with nothing configured the reconciler idles
					// until a connection is saved from the UI.
					go c.start()
					return nil
				},
				OnStop: func(context.Context) error {
					// Guard against double-close if OnStop is called before OnStart
					select {
					case <-c.stopped:
					default:
						close(c.stopped)
					}
					return nil
				},
			},
		),
		CrawlNowFn: func(indexerID int) {
			select {
			case c.triggerChan <- indexerID:
			default:
				// Channel full — drop; caller can retry
			}
		},
		Manager: c,
	}
}

// fromEnv reports whether prowlarr.<key> was resolved from an environment variable.
func fromEnv(r config.ResolvedConfig, key string) bool {
	root, ok := r.NodeMap["prowlarr"]
	if !ok {
		return false
	}

	n, ok := root.ChildMap[key]

	return ok && n.ResolverKey == "env"
}
