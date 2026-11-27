package prowlarrhttp

import (
	"errors"
	"net/http"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/auth"
	"github.com/bitmagnet-io/bitmagnet/internal/httpserver"
	"github.com/bitmagnet-io/bitmagnet/internal/prowlarr"
	"github.com/gin-gonic/gin"
	"go.uber.org/fx"
)

type Params struct {
	fx.In
	CrawlNowFn prowlarr.CrawlNowFunc `name:"prowlarr_crawl_now"`
	Manager    prowlarr.Manager
	Auth       *auth.Service `optional:"true"`
}

type Result struct {
	fx.Out
	Option httpserver.Option `group:"http_server_options"`
}

func New(p Params) Result {
	return Result{
		Option: &builder{crawlNow: p.CrawlNowFn, m: p.Manager, auth: p.Auth},
	}
}

type builder struct {
	crawlNow prowlarr.CrawlNowFunc
	m        prowlarr.Manager
	auth     *auth.Service
}

// registerErrorCode lets the UI show a specific hint for each failure.
func registerErrorCode(err error) string {
	switch {
	case errors.Is(err, prowlarr.ErrBitmagnetUnreachable):
		return "bitmagnet_unreachable"
	case errors.Is(err, prowlarr.ErrBitmagnetKeyRejected):
		return "key_rejected"
	case errors.Is(err, prowlarr.ErrNoTemplate), errors.Is(err, prowlarr.ErrNoAppProfile):
		return "no_template"
	case errors.Is(err, prowlarr.ErrNotConnected):
		return "not_connected"
	case errors.Is(err, prowlarr.ErrUnreachable):
		return "prowlarr_unreachable"
	case errors.Is(err, prowlarr.ErrUnauthorized):
		return "prowlarr_unauthorized"
	default:
		return "error"
	}
}

func (builder) Key() string { return "prowlarr_api" }

type crawlRequest struct {
	IndexerIDs []int `json:"indexerIds"`
}

type connectionRequest struct {
	URL    string `json:"url"`
	APIKey string `json:"apiKey"`
}

type selectionRequest struct {
	ID           int   `json:"id"`
	Selected     bool  `json:"selected"`
	IntervalSecs int   `json:"intervalSecs"`
	Categories   []int `json:"categories"`
}

type testRequest struct {
	IDs []int `json:"ids"`
}

const maxBody = 256 * 1024

// bind caps the body and decodes JSON; it writes a 400 and returns false on failure.
func bind(c *gin.Context, v any) bool {
	c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, maxBody)
	if err := c.ShouldBindJSON(v); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid request body"})
		return false
	}

	return true
}

// fail maps manager errors to HTTP statuses.
func fail(c *gin.Context, err error) {
	status := http.StatusBadGateway // Prowlarr-side failures by default

	switch {
	case errors.Is(err, prowlarr.ErrEnvLocked):
		status = http.StatusConflict
	case errors.Is(err, prowlarr.ErrNotConnected), errors.Is(err, prowlarr.ErrNothingToImport):
		status = http.StatusPreconditionFailed
	case errors.Is(err, prowlarr.ErrNotSelectable):
		status = http.StatusUnprocessableEntity
	}

	c.JSON(status, gin.H{"error": err.Error()})
}

func (b builder) Apply(e *gin.Engine) error {
	g := e.Group("/api/prowlarr")

	g.GET("/register", func(c *gin.Context) {
		ok, err := b.m.Registered(c.Request.Context())
		if err != nil && !errors.Is(err, prowlarr.ErrNotConnected) {
			fail(c, err)
			return
		}
		c.JSON(http.StatusOK, gin.H{"registered": ok})
	})

	g.POST("/register", func(c *gin.Context) {
		var req prowlarr.RegisterRequest
		if !bind(c, &req) {
			return
		}

		if b.auth == nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "authentication is not available", "errorCode": "error"})
			return
		}

		key, err := b.auth.APIKey(c.Request.Context())
		if err != nil {
			c.JSON(http.StatusServiceUnavailable, gin.H{"error": err.Error(), "errorCode": "error"})
			return
		}

		req.APIKey = key

		res, err := b.m.Register(c.Request.Context(), req)
		if err != nil {
			status := http.StatusBadGateway
			if errors.Is(err, prowlarr.ErrNotConnected) {
				status = http.StatusPreconditionFailed
			}
			c.JSON(status, gin.H{"error": err.Error(), "errorCode": registerErrorCode(err)})
			return
		}
		c.JSON(http.StatusOK, res)
	})

	g.GET("/connection", func(c *gin.Context) {
		info, err := b.m.ConnectionInfo(c.Request.Context())
		if err != nil {
			fail(c, err)
			return
		}
		c.JSON(http.StatusOK, info)
	})

	g.POST("/connection/test", func(c *gin.Context) {
		var req connectionRequest
		if !bind(c, &req) {
			return
		}
		c.JSON(http.StatusOK, b.m.TestConnection(c.Request.Context(), req.URL, req.APIKey))
	})

	g.PUT("/connection", func(c *gin.Context) {
		var req connectionRequest
		if !bind(c, &req) {
			return
		}
		res, err := b.m.SaveConnection(c.Request.Context(), req.URL, req.APIKey)
		if err != nil {
			if errors.Is(err, prowlarr.ErrEnvLocked) {
				fail(c, err)
				return
			}
			// Test failed: return the test result so the UI can explain why.
			c.JSON(http.StatusUnprocessableEntity, res)
			return
		}
		c.JSON(http.StatusOK, res)
	})

	g.GET("/indexers", func(c *gin.Context) {
		list, err := b.m.Indexers(c.Request.Context())
		if err != nil {
			fail(c, err)
			return
		}
		c.JSON(http.StatusOK, list)
	})

	g.POST("/indexers/test", func(c *gin.Context) {
		var req testRequest
		if !bind(c, &req) {
			return
		}
		n, err := b.m.TestIndexers(c.Request.Context(), req.IDs)
		if err != nil {
			fail(c, err)
			return
		}
		c.JSON(http.StatusAccepted, gin.H{"started": n})
	})

	g.PUT("/indexers", func(c *gin.Context) {
		var req []selectionRequest
		if !bind(c, &req) {
			return
		}
		if len(req) > 1000 {
			c.JSON(http.StatusBadRequest, gin.H{"error": "too many indexers"})
			return
		}
		sel := make([]prowlarr.IndexerSelection, 0, len(req))
		for _, r := range req {
			if r.ID <= 0 {
				c.JSON(http.StatusBadRequest, gin.H{"error": "indexer ids must be positive"})
				return
			}
			sel = append(sel, prowlarr.IndexerSelection{
				ID: r.ID, Enabled: r.Selected,
				Interval:   time.Duration(r.IntervalSecs) * time.Second, // clamped by the manager
				Categories: r.Categories,
			})
		}
		if err := b.m.SaveSelections(c.Request.Context(), sel); err != nil {
			fail(c, err)
			return
		}
		c.Status(http.StatusNoContent)
	})

	g.POST("/import-yaml", func(c *gin.Context) {
		n, err := b.m.ImportYAML(c.Request.Context())
		if err != nil {
			fail(c, err)
			return
		}
		c.JSON(http.StatusOK, gin.H{"imported": n})
	})

	// POST /api/prowlarr/crawl — triggers an on-demand crawl for the given indexer IDs.
	// Returns 202 Accepted immediately; the crawl runs asynchronously. Only
	// indexers with a running crawl loop are crawled.
	g.POST("/crawl", func(c *gin.Context) {
		c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, 64*1024)
		var req crawlRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid request body"})
			return
		}
		if len(req.IndexerIDs) == 0 {
			c.JSON(http.StatusBadRequest, gin.H{"error": "indexerIds must not be empty"})
			return
		}
		const maxIndexers = 100
		if len(req.IndexerIDs) > maxIndexers {
			c.JSON(http.StatusBadRequest, gin.H{"error": "too many indexerIds"})
			return
		}
		for _, id := range req.IndexerIDs {
			if id <= 0 {
				c.JSON(http.StatusBadRequest, gin.H{"error": "indexerIds must be positive integers"})
				return
			}
		}
		for _, id := range req.IndexerIDs {
			b.crawlNow(id)
		}
		c.JSON(http.StatusAccepted, gin.H{"status": "queued", "count": len(req.IndexerIDs)})
	})

	return nil
}
