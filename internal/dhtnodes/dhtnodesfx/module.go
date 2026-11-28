package dhtnodesfx

import (
	"github.com/bitmagnet-io/bitmagnet/internal/dhtnodes"
	"go.uber.org/fx"
)

func New() fx.Option {
	return fx.Module(
		"dht_nodes",
		fx.Provide(dhtnodes.NewStore, dhtnodes.NewAPI),
	)
}
