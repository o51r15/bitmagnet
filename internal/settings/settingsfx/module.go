package settingsfx

import (
	"github.com/bitmagnet-io/bitmagnet/internal/config"
	"github.com/bitmagnet-io/bitmagnet/internal/config/configresolver"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/settings"
	settingshttp "github.com/bitmagnet-io/bitmagnet/internal/settings/httpserver"
	"github.com/go-playground/validator/v10"
	"go.uber.org/fx"
	"gorm.io/gorm"
)

type params struct {
	fx.In
	Resolved  config.ResolvedConfig
	Specs     []config.Spec             `group:"config_specs"`
	Resolvers []configresolver.Resolver `group:"config_resolvers"`
	Validate  *validator.Validate
	DB        lazy.Lazy[*gorm.DB]
}

func New() fx.Option {
	return fx.Module(
		"settings",
		fx.Provide(func(p params) *settings.Service {
			return settings.NewService(p.Resolved, p.Specs, p.Resolvers, p.Validate, p.DB)
		}),
		fx.Provide(settingshttp.New),
	)
}
