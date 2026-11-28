// Package livesettings applies settings saved in the web UI without a restart.
//
// Settings tagged reload:"live" are watched here and handed to their owners:
// the RSS feed list to the poller, trim settings to the trim worker, the log
// level to the logger and the database size limit to the storage guard. The
// owners do not import the settings package, so there are no import cycles.
package livesettings

import (
	"context"

	"github.com/bitmagnet-io/bitmagnet/internal/dbtrim"
	"github.com/bitmagnet-io/bitmagnet/internal/logging"
	"github.com/bitmagnet-io/bitmagnet/internal/metadataagents"
	"github.com/bitmagnet-io/bitmagnet/internal/metadatabacklog"
	"github.com/bitmagnet-io/bitmagnet/internal/rssfeed"
	"github.com/bitmagnet-io/bitmagnet/internal/settings"
	"github.com/bitmagnet-io/bitmagnet/internal/storageguard"
	"go.uber.org/fx"
	"go.uber.org/zap"
)

type Params struct {
	fx.In
	Lifecycle fx.Lifecycle
	Settings  *settings.Service
	Logger    *zap.SugaredLogger
	LogLevel  zap.AtomicLevel
	Guard     *storageguard.Guard           `optional:"true"`
	RSS       rssfeed.SetConfigFunc         `name:"rssfeed_set_config" optional:"true"`
	Trim      dbtrim.SetConfigFunc          `name:"db_trim_set_config" optional:"true"`
	Backlog   metadatabacklog.SetConfigFunc `name:"metadata_backlog_set_config" optional:"true"`
	Agents    metadataagents.SetConfigFunc  `name:"metadata_agents_set_config" optional:"true"`
}

// New returns the fx module that wires the watchers.
func New() fx.Option {
	return fx.Module("live_settings", fx.Invoke(wire))
}

func wire(p Params) {
	log := p.Logger.Named("live_settings")
	ctx, cancel := context.WithCancel(context.Background())

	p.Lifecycle.Append(fx.Hook{
		OnStart: func(context.Context) error {
			follow(ctx, p.Settings, "log", log, func(c logging.Config) {
				logging.SetLevel(p.LogLevel, c.Level)
			})

			if p.Guard != nil {
				follow(ctx, p.Settings, "storage_guard", log, p.Guard.SetConfig)
			}

			if p.RSS != nil {
				follow(ctx, p.Settings, "rss", log, func(c rssfeed.Config) { p.RSS(c) })
			}

			if p.Trim != nil {
				follow(ctx, p.Settings, "db_trim", log, func(c dbtrim.Config) { p.Trim(c) })
			}

			if p.Backlog != nil {
				follow(ctx, p.Settings, "metadata_backlog", log, func(c metadatabacklog.Config) { p.Backlog(c) })
			}

			if p.Agents != nil {
				follow(ctx, p.Settings, "metadata_agents", log, func(c metadataagents.Config) { p.Agents(c) })
			}

			return nil
		},
		OnStop: func(context.Context) error {
			cancel()
			return nil
		},
	})
}

// follow calls apply with every new value of a spec until ctx ends.
func follow[T any](ctx context.Context, s *settings.Service, spec string, log *zap.SugaredLogger, apply func(T)) {
	_, updates := settings.Watch[T](s, spec)

	go func() {
		for {
			select {
			case <-ctx.Done():
				return
			case v := <-updates:
				apply(v)
				log.Infow("applied saved settings without a restart", "section", spec)
			}
		}
	}()
}
