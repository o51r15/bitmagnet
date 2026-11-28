package metadataagentsfx

import (
	"github.com/bitmagnet-io/bitmagnet/internal/config/configfx"
	"github.com/bitmagnet-io/bitmagnet/internal/metadataagents"
	"github.com/bitmagnet-io/bitmagnet/internal/metadataagents/agentsapi"
	"go.uber.org/fx"
)

func New() fx.Option {
	return fx.Module(
		"metadata_agents",
		configfx.NewConfigModule[metadataagents.Config]("metadata_agents", metadataagents.NewDefaultConfig()),
		fx.Provide(metadataagents.New, agentsapi.New),
	)
}
