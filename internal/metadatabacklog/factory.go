package metadatabacklog

import (
	"github.com/bitmagnet-io/bitmagnet/internal/httpserver"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/processor"
	"github.com/bitmagnet-io/bitmagnet/internal/queue/server"
	"go.uber.org/fx"
	"go.uber.org/zap"
	"gorm.io/gorm"
)

type Params struct {
	fx.In
	Config    Config
	DB        lazy.Lazy[*gorm.DB]
	Processor lazy.Lazy[processor.Processor]
	Logger    *zap.SugaredLogger
}

type Result struct {
	fx.Out
	Store       Store
	Companion   server.Companion  `group:"queue_companions"`
	HTTPOption  httpserver.Option `group:"http_server_options"`
	SetConfigFn SetConfigFunc     `name:"metadata_backlog_set_config"`
}

// SetConfigFunc applies new backlog speed settings without a restart.
type SetConfigFunc func(Config)

func New(p Params) Result {
	logger := p.Logger.Named("metadata_backlog")
	store := Store{DB: p.DB}
	trickle := NewTrickle(p.Config, store, p.Processor, logger)

	return Result{
		Store:       store,
		Companion:   trickle,
		HTTPOption:  &httpOption{store: store, trickle: trickle, logger: logger},
		SetConfigFn: trickle.SetConfig,
	}
}
