package queue

import (
	"context"
	"encoding/json"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/processor"
	"github.com/bitmagnet-io/bitmagnet/internal/queue/handler"
	"github.com/jackc/pgx/v5/pgxpool"
	"go.uber.org/fx"
	"go.uber.org/zap"
)

type Params struct {
	fx.In
	Processor lazy.Lazy[processor.Processor]
	Config    processor.Config
	PgxPool   lazy.Lazy[*pgxpool.Pool]
	Logger    *zap.SugaredLogger
}

type Result struct {
	fx.Out
	Handler lazy.Lazy[handler.Handler] `group:"queue_handlers"`
}

func New(p Params) Result {
	return Result{
		Handler: lazy.New(func() (handler.Handler, error) {
			pr, err := p.Processor.Get()
			if err != nil {
				return handler.Handler{}, err
			}

			pool, err := p.PgxPool.Get()
			if err != nil {
				return handler.Handler{}, err
			}

			concurrency := EffectiveConcurrency(p.Config.Concurrency, int(pool.Config().MaxConns))
			if concurrency < p.Config.Concurrency {
				p.Logger.Named("processor").Warnw(
					"processor.concurrency reduced to fit the database connection pool; raise postgres.max_conns to allow more",
					"configured", p.Config.Concurrency,
					"effective", concurrency,
					"pool_max_conns", pool.Config().MaxConns,
				)
			}

			return handler.New(
				processor.MessageName,
				func(ctx context.Context, job model.QueueJob) (err error) {
					msg := &processor.MessageParams{}
					if err := json.Unmarshal([]byte(job.Payload), msg); err != nil {
						return err
					}

					return pr.Process(ctx, *msg)
				},
				handler.JobTimeout(time.Second*60*10),
				handler.Concurrency(concurrency),
			), nil
		}),
	}
}

// EffectiveConcurrency caps job concurrency at half the connection pool.
// The queue server holds one pooled connection per running job for the whole
// job (the claim transaction), and each job needs further connections to do
// its work; with concurrency >= pool size every connection ends up held by a
// claim and the whole app stalls waiting for one.
func EffectiveConcurrency(configured, poolMaxConns int) int {
	limit := max(1, poolMaxConns/2)

	return max(1, min(configured, limit))
}
