package authfx

import (
	"github.com/bitmagnet-io/bitmagnet/internal/auth"
	"github.com/bitmagnet-io/bitmagnet/internal/config"
	"github.com/bitmagnet-io/bitmagnet/internal/config/configfx"
	"github.com/bitmagnet-io/bitmagnet/internal/httpserver"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"go.uber.org/fx"
	"gorm.io/gorm"
)

func New() fx.Option {
	return fx.Module(
		"auth",
		configfx.NewConfigModule[auth.Config]("auth", auth.NewDefaultConfig()),
		fx.Provide(
			func(cfg auth.Config, db lazy.Lazy[*gorm.DB], rc config.ResolvedConfig) *auth.Service {
				fromDefault := rc.NodeMap["auth"].ChildMap["require_torznab_key"].ResolverKey == ""
				return auth.NewService(cfg, db, fromDefault)
			},
			func(s *auth.Service) httpserver.Guard { return s },
		),
	)
}
