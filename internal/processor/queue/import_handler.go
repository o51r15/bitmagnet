package queue

import (
	"context"
	"encoding/json"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/classifier"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/metadatabacklog"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/processor"
	"github.com/bitmagnet-io/bitmagnet/internal/queue/handler"
	"go.uber.org/fx"
	"go.uber.org/zap"
)

type ImportParams struct {
	fx.In
	Processor lazy.Lazy[processor.Processor]
	Backlog   metadatabacklog.Store
	Logger    *zap.SugaredLogger
}

type ImportResult struct {
	fx.Out
	Handler lazy.Lazy[handler.Handler] `group:"queue_handlers"`
}

// NewImport handles stage 1 of database imports: classification from the
// torrent name only, one job at a time so live classification keeps its
// workers. Torrents still unmatched afterwards go to the metadata backlog,
// which looks them up slowly.
func NewImport(p ImportParams) ImportResult {
	logger := p.Logger.Named("import_classify")

	return ImportResult{
		Handler: lazy.New(func() (handler.Handler, error) {
			pr, err := p.Processor.Get()
			if err != nil {
				return handler.Handler{}, err
			}

			return handler.New(
				processor.ImportMessageName,
				func(ctx context.Context, job model.QueueJob) error {
					msg := &processor.MessageParams{}
					if err := json.Unmarshal([]byte(job.Payload), msg); err != nil {
						return err
					}

					msg.ClassifierFlags = nameOnly(msg.ClassifierFlags)

					if err := pr.Process(ctx, *msg); err != nil {
						return err
					}

					if _, err := p.Backlog.EnqueueHashes(ctx, msg.InfoHashes, metadatabacklog.ReasonImport); err != nil {
						// The torrents are classified; only the later lookup is missing.
						// A backfill from Settings picks them up again.
						logger.Warnw("could not add torrents to the metadata backlog", "error", err)
					}

					return nil
				},
				handler.JobTimeout(10*time.Minute),
				handler.Concurrency(1),
			), nil
		}),
	}
}

// nameOnly switches off every outside API, whatever the job asked for.
func nameOnly(flags classifier.Flags) classifier.Flags {
	out := classifier.Flags{}
	for k, v := range flags {
		out[k] = v
	}

	out["apis_enabled"] = false

	return out
}
