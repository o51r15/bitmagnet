package storageguardfx

import (
	"context"
	"database/sql"

	"github.com/bitmagnet-io/bitmagnet/internal/config/configfx"
	"github.com/bitmagnet-io/bitmagnet/internal/health"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/storageguard"
	"go.uber.org/fx"
	"go.uber.org/zap"
)

type params struct {
	fx.In
	Config storageguard.Config
	DB     lazy.Lazy[*sql.DB]
	Logger *zap.SugaredLogger
}

type result struct {
	fx.Out
	Guard       *storageguard.Guard
	HealthCheck health.CheckerOption `group:"health_check_options"`
}

func New() fx.Option {
	return fx.Module(
		"storage_guard",
		configfx.NewConfigModule[storageguard.Config]("storage_guard", storageguard.NewDefaultConfig()),
		fx.Provide(func(p params) result {
			g := storageguard.New(p.Config, func(ctx context.Context) (uint64, error) {
				db, err := p.DB.Get()
				if err != nil {
					return 0, err
				}

				var size uint64
				err = db.QueryRowContext(ctx, "SELECT pg_database_size(current_database())").Scan(&size)

				return size, err
			}, p.Logger.Named("storage_guard"))

			return result{Guard: g, HealthCheck: storageguard.HealthCheck(g)}
		}),
	)
}
