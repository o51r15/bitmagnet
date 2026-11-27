package setupfx

import (
	"context"

	"github.com/bitmagnet-io/bitmagnet/internal/auth"
	"github.com/bitmagnet-io/bitmagnet/internal/httpserver"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/prowlarr"
	"github.com/bitmagnet-io/bitmagnet/internal/settings"
	"github.com/bitmagnet-io/bitmagnet/internal/setup"
	"github.com/bitmagnet-io/bitmagnet/internal/tmdb"
	"go.uber.org/fx"
	"gorm.io/gorm"
)

type params struct {
	fx.In
	DB       lazy.Lazy[*gorm.DB]
	Settings *settings.Service
	Auth     *auth.Service    `optional:"true"`
	Prowlarr prowlarr.Manager `optional:"true"`
	TMDB     tmdb.Config
}

type result struct {
	fx.Out
	Service *setup.Service
	Option  httpserver.Option `group:"http_server_options"`
}

func New() fx.Option {
	return fx.Module(
		"setup",
		fx.Provide(func(p params) result {
			var pm setup.Prowlarr
			if p.Prowlarr != nil {
				pm = p.Prowlarr
			}

			s := setup.NewService(setup.NewStore(p.DB), p.Settings, p.Auth, pm,
				func(ctx context.Context, key string) error {
					return tmdb.ValidateKey(ctx, p.TMDB.BaseURL, key)
				})

			return result{Service: s, Option: setup.NewOption(s)}
		}),
	)
}
