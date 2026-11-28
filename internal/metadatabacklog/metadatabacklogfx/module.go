package metadatabacklogfx

import (
	"github.com/bitmagnet-io/bitmagnet/internal/config/configfx"
	"github.com/bitmagnet-io/bitmagnet/internal/metadatabacklog"
	"go.uber.org/fx"
)

func New() fx.Option {
	return fx.Module(
		"metadata_backlog",
		configfx.NewConfigModule[metadatabacklog.Config]("metadata_backlog", metadatabacklog.NewDefaultConfig()),
		fx.Provide(metadatabacklog.NewStore, metadatabacklog.New),
	)
}
