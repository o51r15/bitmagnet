package setup

import (
	"errors"
	"net/http"

	"github.com/bitmagnet-io/bitmagnet/internal/settings"
	"github.com/gin-gonic/gin"
)

type builder struct{ s *Service }

// NewOption exposes /api/setup (option key setup_api).
func NewOption(s *Service) builder { return builder{s: s} }

func (builder) Key() string { return "setup_api" }

func bind(c *gin.Context, v any) bool {
	c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, 64*1024)
	if err := c.ShouldBindJSON(v); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid request body"})
		return false
	}

	return true
}

func (b builder) Apply(e *gin.Engine) error {
	g := e.Group("/api/setup")

	g.GET("/status", func(c *gin.Context) {
		st, err := b.s.Status(c.Request.Context())
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, st)
	})

	g.POST("/complete", func(c *gin.Context) {
		if err := b.s.Complete(c.Request.Context()); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, gin.H{"ok": true})
	})

	g.POST("/skip", func(c *gin.Context) {
		var body struct {
			Step string `json:"step"`
		}
		if !bind(c, &body) {
			return
		}
		if err := b.s.Skip(c.Request.Context(), body.Step); err != nil {
			status := http.StatusInternalServerError
			if errors.Is(err, ErrUnknownStep) {
				status = http.StatusBadRequest
			}
			c.JSON(status, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, gin.H{"ok": true})
	})

	g.POST("/test/tmdb", func(c *gin.Context) {
		var body struct {
			APIKey string `json:"apiKey"`
		}
		if !bind(c, &body) {
			return
		}
		if err := b.s.TestTMDB(c.Request.Context(), body.APIKey); err != nil {
			c.JSON(http.StatusOK, gin.H{"ok": false, "error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, gin.H{"ok": true})
	})

	g.POST("/mode", func(c *gin.Context) {
		var req ModeRequest
		if !bind(c, &req) {
			return
		}
		res, err := b.s.ApplyMode(c.Request.Context(), req)
		if err != nil {
			var verr *settings.ValidationError
			switch {
			case errors.Is(err, ErrBadMode):
				c.JSON(http.StatusUnprocessableEntity, gin.H{"error": err.Error()})
			case errors.As(err, &verr):
				c.JSON(http.StatusUnprocessableEntity, gin.H{"error": verr.Error(), "fields": verr.Fields})
			default:
				c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			}
			return
		}
		c.JSON(http.StatusOK, res)
	})

	return nil
}
