package server

import (
	"context"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/database/dao"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/queue/handler"
	"github.com/bitmagnet-io/bitmagnet/internal/worker"
	"go.uber.org/fx"
	"go.uber.org/zap"
)

type Params struct {
	fx.In
	Query lazy.Lazy[*dao.Query]
	// PgxPool  lazy.Lazy[*pgxpool.Pool]
	Handlers []lazy.Lazy[handler.Handler] `group:"queue_handlers"`
	// Companions run alongside the queue server, e.g. the metadata backlog.
	Companions []Companion `group:"queue_companions"`
	Logger     *zap.SugaredLogger
}

// Companion is background work that runs only while the queue server runs.
type Companion interface {
	Start(ctx context.Context)
	Stop()
}

type Result struct {
	fx.Out
	Worker worker.Worker `group:"workers"`
}

func New(p Params) Result {
	stopped := make(chan struct{})

	return Result{
		Worker: worker.NewWorker(
			"queue_server",
			fx.Hook{
				OnStart: func(context.Context) error {
					// pool, err := p.PgxPool.Get()
					// if err != nil {
					// 	return err
					// }
					query, err := p.Query.Get()
					if err != nil {
						return err
					}
					handlers := make([]handler.Handler, 0, len(p.Handlers))
					for _, lh := range p.Handlers {
						h, err := lh.Get()
						if err != nil {
							return err
						}
						handlers = append(handlers, h)
					}
					srv := server{
						stopped: stopped,
						query:   query,
						// pool:       pool,
						handlers:   handlers,
						gcInterval: time.Minute * 10,
						logger:     p.Logger.Named("queue"),
					}
					// todo: Fix!
					//nolint:contextcheck
					if err := srv.Start(context.Background()); err != nil {
						return err
					}
					for _, c := range p.Companions {
						//nolint:contextcheck
						c.Start(context.Background())
					}
					return nil
				},
				OnStop: func(context.Context) error {
					for _, c := range p.Companions {
						c.Stop()
					}
					close(stopped)
					return nil
				},
			},
		),
	}
}
