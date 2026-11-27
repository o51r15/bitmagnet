package rssfeed

import (
	"context"

	"github.com/bitmagnet-io/bitmagnet/internal/importer"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/worker"
	"go.uber.org/fx"
	"go.uber.org/zap"
	"gorm.io/gorm"
)

type Params struct {
	fx.In
	Config   Config
	DB       lazy.Lazy[*gorm.DB]
	Importer lazy.Lazy[importer.Importer]
	Logger   *zap.SugaredLogger
}

type Result struct {
	fx.Out
	Worker      worker.Worker `group:"workers"`
	PollNowFn   PollNowFunc   `name:"rssfeed_poll_now"`
	ListFeedsFn ListFeedsFunc `name:"rssfeed_list_feeds"`
	SetConfigFn SetConfigFunc `name:"rssfeed_set_config"`
}

// SetConfigFunc applies a new RSS configuration without a restart.
type SetConfigFunc func(Config)

func New(p Params) Result {
	pl := newPoller(p.Config, p.DB, p.Importer, p.Logger.Named("rssfeed"))

	return Result{
		Worker: worker.NewWorker(
			"rssfeed_poller",
			fx.Hook{
				OnStart: func(ctx context.Context) error {
					// Always start: feeds added or enabled later in Settings
					// begin polling without a restart.
					go pl.start(ctx)
					return nil
				},
				OnStop: func(context.Context) error {
					select {
					case <-pl.stopped:
					default:
						close(pl.stopped)
					}
					pl.stop()
					return nil
				},
			},
		),
		PollNowFn: func(feedName string) {
			select {
			case pl.triggerChan <- feedName:
			default:
			}
		},
		ListFeedsFn: pl.listFeeds,
		SetConfigFn: pl.SetConfig,
	}
}
