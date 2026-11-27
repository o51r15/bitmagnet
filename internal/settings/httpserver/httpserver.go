package settingshttp

import (
	"errors"
	"net/http"

	"github.com/bitmagnet-io/bitmagnet/internal/httpserver"
	"github.com/bitmagnet-io/bitmagnet/internal/settings"
	"github.com/gin-gonic/gin"
	"go.uber.org/fx"
)

type Params struct {
	fx.In
	Service *settings.Service
}

type Result struct {
	fx.Out
	Option httpserver.Option `group:"http_server_options"`
}

func New(p Params) Result {
	return Result{Option: builder{s: p.Service}}
}

type builder struct{ s *settings.Service }

func (builder) Key() string { return "settings_api" }

func (b builder) Apply(e *gin.Engine) error {
	g := e.Group("/api/settings")

	g.GET("", func(c *gin.Context) {
		tree, err := b.s.Tree(c.Request.Context())
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, tree)
	})

	g.PUT("", func(c *gin.Context) {
		c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, 1<<20)

		var ch settings.Change
		if err := c.ShouldBindJSON(&ch); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid request body"})
			return
		}

		changed, err := b.s.Apply(c.Request.Context(), ch)
		if err != nil {
			respondError(c, err)
			return
		}
		c.JSON(http.StatusOK, gin.H{"restartRequired": changed})
	})

	g.POST("/import-yaml", func(c *gin.Context) {
		n, err := b.s.ImportYAML(c.Request.Context())
		if err != nil {
			respondError(c, err)
			return
		}
		c.JSON(http.StatusOK, gin.H{"imported": n})
	})

	return nil
}

func respondError(c *gin.Context, err error) {
	var verr *settings.ValidationError
	if errors.As(err, &verr) {
		status := http.StatusUnprocessableEntity
		if verr.Locked {
			status = http.StatusConflict
		}
		c.JSON(status, gin.H{"error": verr.Error(), "fields": verr.Fields})

		return
	}

	c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
}
