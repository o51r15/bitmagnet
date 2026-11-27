package workerfx

import (
	"github.com/bitmagnet-io/bitmagnet/internal/config/configfx"
	"github.com/bitmagnet-io/bitmagnet/internal/worker"
	"go.uber.org/fx"
)

func New() fx.Option {
	return fx.Module(
		"worker",
		configfx.NewConfigModule[worker.Config]("workers", worker.NewDefaultConfig()),
		fx.Provide(worker.NewRegistry),
	)
}
