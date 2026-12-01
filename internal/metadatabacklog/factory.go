package metadatabacklog

import (
	"github.com/bitmagnet-io/bitmagnet/internal/httpserver"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/metadataagents"
	"github.com/bitmagnet-io/bitmagnet/internal/processor"
	"github.com/bitmagnet-io/bitmagnet/internal/queue/server"
	"go.uber.org/fx"
	"go.uber.org/zap"
	"gorm.io/gorm"
)

type StoreParams struct {
	fx.In
	DB lazy.Lazy[*gorm.DB]
}

type StoreResult struct {
	fx.Out
	Store   Store
	Waiting processor.WaitingSink
}

// NewStore is separate from New because the processor needs the store, and
// the backlog worker needs the processor.
func NewStore(p StoreParams) StoreResult {
	s := Store{DB: p.DB}
	return StoreResult{Store: s, Waiting: s}
}

type Params struct {
	fx.In
	Config    Config
	Store     Store
	Processor lazy.Lazy[processor.Processor]
	Chain     *metadataagents.Chain
	Logger    *zap.SugaredLogger
}

type Result struct {
	fx.Out
	Companion   server.Companion  `group:"queue_companions"`
	HTTPOption  httpserver.Option `group:"http_server_options"`
	SetConfigFn SetConfigFunc     `name:"metadata_backlog_set_config"`
}

// SetConfigFunc applies new backlog speed settings without a restart.
type SetConfigFunc func(Config)

func New(p Params) Result {
	logger := p.Logger.Named("metadata_backlog")
	store := p.Store
	trickle := NewTrickle(p.Config, store, p.Processor, logger)
	trickle.Blocker = p.Chain

	return Result{
		Companion:   trickle,
		HTTPOption:  &httpOption{store: store, trickle: trickle, chain: p.Chain, logger: logger},
		SetConfigFn: trickle.SetConfig,
	}
}
