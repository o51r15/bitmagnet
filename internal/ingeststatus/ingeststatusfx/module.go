package ingeststatusfx

import (
	"github.com/bitmagnet-io/bitmagnet/internal/ingeststatus"
	"go.uber.org/fx"
)

func New() fx.Option {
	return fx.Module(
		"ingest_status",
		fx.Provide(ingeststatus.New),
	)
}
