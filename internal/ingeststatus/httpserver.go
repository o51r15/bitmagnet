package ingeststatus

import (
	"context"
	"net/http"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/httpserver"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/gin-gonic/gin"
	"go.uber.org/fx"
	"go.uber.org/zap"
	"gorm.io/gorm"
)

type Params struct {
	fx.In
	DB     lazy.Lazy[*gorm.DB]
	Logger *zap.SugaredLogger
}

type Result struct {
	fx.Out
	Option httpserver.Option `group:"http_server_options"`
}

func New(p Params) Result {
	return Result{Option: &builder{
		cache:  NewCache(30*time.Second, p.DB.Get),
		logger: p.Logger.Named("ingest_status"),
	}}
}

type builder struct {
	cache  *Cache
	logger *zap.SugaredLogger
}

func (*builder) Key() string { return "ingest_status_api" }

func (b *builder) Apply(e *gin.Engine) error {
	// GET /api/status/ingest - per-source last-added time and 24h count.
	e.GET("/api/status/ingest", func(c *gin.Context) {
		ctx, cancel := context.WithTimeout(c.Request.Context(), 15*time.Second)
		defer cancel()

		res, err := b.cache.Get(ctx)
		if err != nil {
			b.logger.Warnw("ingest status query failed", "error", err)
			c.JSON(http.StatusServiceUnavailable, gin.H{"error": "ingest status unavailable"})

			return
		}

		c.JSON(http.StatusOK, gin.H{"sources": res})
	})

	return nil
}
