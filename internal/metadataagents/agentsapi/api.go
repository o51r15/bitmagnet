// Package agentsapi is the HTTP API behind Settings › Metadata agents.
package agentsapi

import (
	"context"
	"errors"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/classifier/classification"
	"github.com/bitmagnet-io/bitmagnet/internal/httpserver"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/metadataagents"
	"github.com/bitmagnet-io/bitmagnet/internal/metadatabacklog"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/titlematch"
	"github.com/gin-gonic/gin"
	"go.uber.org/fx"
	"go.uber.org/zap"
	"gorm.io/gorm"
)

type Params struct {
	fx.In
	Store   metadataagents.Store
	Chain   *metadataagents.Chain
	Backlog metadatabacklog.Store
	DB      lazy.Lazy[*gorm.DB]
	Logger  *zap.SugaredLogger
}

type Result struct {
	fx.Out
	HTTPOption httpserver.Option `group:"http_server_options"`
}

func New(p Params) Result {
	return Result{HTTPOption: &api{
		store:   p.Store,
		chain:   p.Chain,
		backlog: p.Backlog,
		db:      p.DB,
		logger:  p.Logger.Named("metadata_agents"),
	}}
}

type purgeState struct {
	AgentID int    `json:"agentId"`
	Name    string `json:"name"`
	Done    int64  `json:"done"`
	Total   int64  `json:"total"`
	Running bool   `json:"running"`
	Error   string `json:"error,omitempty"`
}

type api struct {
	store   metadataagents.Store
	chain   *metadataagents.Chain
	backlog metadatabacklog.Store
	db      lazy.Lazy[*gorm.DB]
	logger  *zap.SugaredLogger

	mu    sync.Mutex
	purge *purgeState
}

func (*api) Key() string { return "metadata_agents_api" }

var validTypes = map[string]bool{"movie": true, "tv_show": true, "xxx": true, "ebook": true, "audiobook": true, "comic": true}

func agentKind(k string) (string, error) {
	switch k {
	case "", metadataagents.KindPlex:
		return metadataagents.KindPlex, nil
	case metadataagents.KindABS:
		return metadataagents.KindABS, nil
	default:
		return "", errors.New("unknown server format " + k)
	}
}

type agentRequest struct {
	Kind          string   `json:"kind"` // plex (default) or abs
	Name          string   `json:"name"`
	URL           string   `json:"url"`
	Token         *string  `json:"token"` // nil keeps the saved token
	Source        string   `json:"source"`
	ContentTypes  []string `json:"contentTypes"`
	Enabled       bool     `json:"enabled"`
	RatePerSecond int      `json:"ratePerSecond"`
	DailyCap      int      `json:"dailyCap"`        // new torrents; 0 = no limit
	BacklogCap    int      `json:"backlogDailyCap"` // backfill; 0 = no limit
	TrustScore    bool     `json:"trustServerScore"`
}

func fail(c *gin.Context, code int, msg string) {
	c.JSON(code, gin.H{"error": msg})
}

func idParam(c *gin.Context) (int, bool) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		fail(c, http.StatusBadRequest, "bad agent id")
		return 0, false
	}

	return id, true
}

func cleanURL(raw string) (string, error) {
	raw = strings.TrimRight(strings.TrimSpace(raw), "/")

	u, err := url.Parse(raw)
	if err != nil || (u.Scheme != "http" && u.Scheme != "https") || u.Host == "" {
		return "", errors.New("the address must start with http:// or https://")
	}

	return raw, nil
}

func (r agentRequest) types() (string, error) {
	var out []string

	for _, t := range r.ContentTypes {
		if !validTypes[t] {
			return "", errors.New("unknown content type " + t)
		}

		out = append(out, t)
	}

	if len(out) == 0 {
		return "", errors.New("choose at least one content type")
	}

	return strings.Join(out, ","), nil
}

func clampRate(n int) int {
	if n < 1 {
		return 5
	}

	if n > 50 {
		return 50
	}

	return n
}

func (a *api) reload(ctx context.Context) {
	if err := a.chain.Reload(ctx); err != nil {
		a.logger.Errorw("metadata agents: reload failed", "error", err)
	}
}

func (a *api) Apply(e *gin.Engine) error {
	g := e.Group("/api/metadata/agents")

	g.GET("", func(c *gin.Context) {
		list, err := a.chain.Statuses(c.Request.Context())
		if err != nil {
			fail(c, http.StatusInternalServerError, err.Error())
			return
		}

		a.mu.Lock()
		var p *purgeState
		if a.purge != nil {
			cp := *a.purge
			p = &cp
		}
		a.mu.Unlock()

		c.JSON(http.StatusOK, gin.H{"agents": list, "strictness": titlematch.Strictness(), "purge": p})
	})

	// Read a provider's manifest so the add form can fill itself in.
	g.POST("/probe", func(c *gin.Context) {
		var req struct {
			Kind  string `json:"kind"`
			URL   string `json:"url"`
			Token string `json:"token"`
			// ID: when editing, an empty token means "use the saved one", but
			// only while the address is unchanged, so a saved key is never
			// sent to a different server.
			ID *int `json:"id"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			fail(c, http.StatusBadRequest, "bad request")
			return
		}

		u, err := cleanURL(req.URL)
		if err != nil {
			fail(c, http.StatusBadRequest, err.Error())
			return
		}

		if req.Token == "" && req.ID != nil {
			if row, err := a.store.Get(c.Request.Context(), *req.ID); err == nil && row.URL == u {
				req.Token = row.Token
			}
		}

		ctx, cancel := context.WithTimeout(c.Request.Context(), 15*time.Second)
		defer cancel()

		kind, err := agentKind(req.Kind)
		if err != nil {
			fail(c, http.StatusBadRequest, err.Error())
			return
		}

		var m metadataagents.Manifest
		if kind == metadataagents.KindABS {
			m, err = metadataagents.ProbeABS(ctx, u, req.Token)
		} else {
			m, err = metadataagents.ReadManifest(ctx, u, req.Token)
		}

		if err != nil {
			fail(c, http.StatusBadGateway, err.Error())
			return
		}

		c.JSON(http.StatusOK, m)
	})

	g.POST("", func(c *gin.Context) {
		var req agentRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			fail(c, http.StatusBadRequest, "bad request")
			return
		}

		u, err := cleanURL(req.URL)
		if err != nil {
			fail(c, http.StatusBadRequest, err.Error())
			return
		}

		types, err := req.types()
		if err != nil {
			fail(c, http.StatusBadRequest, err.Error())
			return
		}

		source := metadataagents.SourceKey(req.Source)
		if source == "" {
			fail(c, http.StatusBadRequest, "a source key is needed")
			return
		}

		name := strings.TrimSpace(req.Name)
		if name == "" {
			name = source
		}

		kind, err := agentKind(req.Kind)
		if err != nil {
			fail(c, http.StatusBadRequest, err.Error())
			return
		}

		row := metadataagents.Row{
			Kind:          kind,
			Name:          name,
			URL:           u,
			Source:        source,
			ContentTypes:  types,
			Enabled:       req.Enabled,
			RatePerSecond: clampRate(req.RatePerSecond),
			DailyCap:      max(req.DailyCap, 0),
			BacklogCap:    max(req.BacklogCap, 0),
			TrustScore:    req.TrustScore,
		}
		if req.Token != nil {
			row.Token = strings.TrimSpace(*req.Token)
		}

		created, err := a.store.Create(c.Request.Context(), row)
		if err != nil {
			fail(c, http.StatusBadRequest, err.Error())
			return
		}

		a.reload(c.Request.Context())
		c.JSON(http.StatusCreated, gin.H{"id": created.ID})
	})

	g.PUT("/:id", func(c *gin.Context) {
		id, ok := idParam(c)
		if !ok {
			return
		}

		var req agentRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			fail(c, http.StatusBadRequest, "bad request")
			return
		}

		row, err := a.store.Get(c.Request.Context(), id)
		if err != nil {
			fail(c, http.StatusNotFound, err.Error())
			return
		}

		types, err := req.types()
		if err != nil {
			fail(c, http.StatusBadRequest, err.Error())
			return
		}

		row.ContentTypes = types
		row.Enabled = req.Enabled

		if row.Kind != metadataagents.KindTMDB {
			u, err := cleanURL(req.URL)
			if err != nil {
				fail(c, http.StatusBadRequest, err.Error())
				return
			}

			row.URL = u
			if n := strings.TrimSpace(req.Name); n != "" {
				row.Name = n
			}

			row.RatePerSecond = clampRate(req.RatePerSecond)
			row.DailyCap = max(req.DailyCap, 0)
			row.BacklogCap = max(req.BacklogCap, 0)
			row.TrustScore = req.TrustScore

			if req.Token != nil {
				row.Token = strings.TrimSpace(*req.Token)
			}
		}

		if err := a.store.Update(c.Request.Context(), row, req.Token == nil); err != nil {
			fail(c, http.StatusBadRequest, err.Error())
			return
		}

		a.reload(c.Request.Context())
		c.JSON(http.StatusOK, gin.H{"id": id})
	})

	g.DELETE("/:id", func(c *gin.Context) {
		id, ok := idParam(c)
		if !ok {
			return
		}

		if err := a.store.Delete(c.Request.Context(), id); err != nil {
			fail(c, http.StatusNotFound, "only added agents can be removed")
			return
		}

		a.reload(c.Request.Context())
		c.Status(http.StatusNoContent)
	})

	g.POST("/order", func(c *gin.Context) {
		var req struct {
			IDs []int `json:"ids"`
		}
		if err := c.ShouldBindJSON(&req); err != nil || len(req.IDs) == 0 {
			fail(c, http.StatusBadRequest, "ids are needed")
			return
		}

		if err := a.store.Reorder(c.Request.Context(), req.IDs); err != nil {
			fail(c, http.StatusInternalServerError, err.Error())
			return
		}

		a.reload(c.Request.Context())
		c.Status(http.StatusNoContent)
	})

	g.POST("/:id/test", a.test)
	g.GET("/:id/purge", a.purgePreview)
	g.POST("/:id/purge", a.purgeRun)

	return nil
}

type testResult struct {
	Matched bool           `json:"matched"`
	Content *testedContent `json:"content,omitempty"`
	Error   string         `json:"error,omitempty"`
	TookMs  int64          `json:"tookMs"`
}

type testedContent struct {
	Source   string `json:"source"`
	ID       string `json:"id"`
	Title    string `json:"title"`
	Year     int    `json:"year,omitempty"`
	Overview string `json:"overview,omitempty"`
}

func (a *api) test(c *gin.Context) {
	id, ok := idParam(c)
	if !ok {
		return
	}

	var req struct {
		Title string `json:"title"`
		Type  string `json:"type"`
		Year  int    `json:"year"`
	}
	if err := c.ShouldBindJSON(&req); err != nil || strings.TrimSpace(req.Title) == "" {
		fail(c, http.StatusBadRequest, "a title is needed")
		return
	}

	ct := model.NullContentType{}
	if parsed, err := model.ParseContentType(req.Type); err == nil {
		ct = model.NewNullContentType(parsed)
	}

	ctx, cancel := context.WithTimeout(c.Request.Context(), 30*time.Second)
	defer cancel()

	start := time.Now()
	q := metadataagents.NewQuery(ct, strings.TrimSpace(req.Title), model.Year(req.Year))
	q.Name = q.Title // book agents read "Author - Title" from it

	content, err := a.chain.Test(ctx, id, q)
	res := testResult{TookMs: time.Since(start).Milliseconds()}

	switch {
	case err == nil:
		res.Matched = true
		res.Content = &testedContent{
			Source: content.Source, ID: content.ID, Title: content.Title,
			Year: int(content.ReleaseYear), Overview: content.Overview.String,
		}
	case errors.Is(err, classification.ErrUnmatched):
	case errors.Is(err, metadataagents.ErrNotFound):
		fail(c, http.StatusNotFound, err.Error())
		return
	default:
		res.Error = err.Error()
	}

	c.JSON(http.StatusOK, res)
}

func (a *api) purgePreview(c *gin.Context) {
	id, ok := idParam(c)
	if !ok {
		return
	}

	row, err := a.store.Get(c.Request.Context(), id)
	if err != nil {
		fail(c, http.StatusNotFound, err.Error())
		return
	}

	db, err := a.db.Get()
	if err != nil {
		fail(c, http.StatusInternalServerError, err.Error())
		return
	}

	counts, err := countPurge(c.Request.Context(), db, row.Source)
	if err != nil {
		fail(c, http.StatusInternalServerError, err.Error())
		return
	}

	c.JSON(http.StatusOK, gin.H{"name": row.Name, "counts": counts})
}

func (a *api) purgeRun(c *gin.Context) {
	id, ok := idParam(c)
	if !ok {
		return
	}

	var req struct {
		Confirm string `json:"confirm"`
	}
	_ = c.ShouldBindJSON(&req)

	row, err := a.store.Get(c.Request.Context(), id)
	if err != nil {
		fail(c, http.StatusNotFound, err.Error())
		return
	}

	if strings.TrimSpace(req.Confirm) != row.Name {
		fail(c, http.StatusBadRequest, "type the agent's name to confirm")
		return
	}

	db, err := a.db.Get()
	if err != nil {
		fail(c, http.StatusInternalServerError, err.Error())
		return
	}

	counts, err := countPurge(c.Request.Context(), db, row.Source)
	if err != nil {
		fail(c, http.StatusInternalServerError, err.Error())
		return
	}

	a.mu.Lock()
	if a.purge != nil && a.purge.Running {
		a.mu.Unlock()
		fail(c, http.StatusConflict, "a purge is already running")

		return
	}

	state := &purgeState{AgentID: row.ID, Name: row.Name, Total: counts.Torrents, Running: true}
	a.purge = state
	a.mu.Unlock()

	go func() {
		err := purge(context.Background(), db, a.backlog, row.Source, func(done int64) {
			a.mu.Lock()
			state.Done = done
			a.mu.Unlock()
		})

		a.mu.Lock()
		state.Running = false
		if err != nil {
			state.Error = err.Error()
		}
		a.mu.Unlock()

		if err != nil {
			a.logger.Errorw("metadata agents: purge failed", "agent", row.Name, "error", err)
		} else {
			a.logger.Infow("metadata agents: purged", "agent", row.Name, "torrents", counts.Torrents, "content", counts.Content)
		}
	}()

	c.JSON(http.StatusAccepted, gin.H{"status": "started", "counts": counts})
}
