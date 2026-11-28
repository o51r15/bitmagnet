package dhtnodes

import (
	"encoding/json"
	"errors"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/concurrency"
	"github.com/bitmagnet-io/bitmagnet/internal/dhtcrawler"
	"github.com/bitmagnet-io/bitmagnet/internal/httpserver"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/gin-gonic/gin"
	"go.uber.org/fx"
	"go.uber.org/zap"
	"golang.org/x/time/rate"
)

// HeartbeatInterval is how often nodes are asked to check in. A node not seen
// for three intervals shows as offline.
const HeartbeatInterval = 30 * time.Second

// Per-node request limit. A busy node sends a triage batch every few seconds
// and far fewer of everything else, so this only stops a runaway node.
const (
	nodeRate  = 20
	nodeBurst = 60
)

type Params struct {
	fx.In
	Store   *Store
	Direct  *dhtcrawler.DirectStore
	Crawler dhtcrawler.Config
	Logger  *zap.SugaredLogger
	// LocalActive is the main's own crawler.
	LocalActive *concurrency.AtomicValue[bool] `name:"dht_crawler_active" optional:"true"`
}

type Result struct {
	fx.Out
	HTTPOption httpserver.Option `group:"http_server_options"`
}

func NewAPI(p Params) Result {
	warnOldSidecar(p.Logger)

	a := newAPI(p.Store, p.Direct, p.Crawler, p.Logger)
	a.localActive = p.LocalActive

	return Result{HTTPOption: a}
}

// warnOldSidecar points people with the old shared-Postgres sidecar settings
// at DHT nodes. The settings no longer do anything.
func warnOldSidecar(logger *zap.SugaredLogger) {
	for _, k := range []string{"DHT_CRAWLER_SIDECAR_ENABLED", "DHT_CRAWLER_SIDECAR_URL", "DHT_SIDECAR_ENABLED", "DHT_SIDECAR_URL"} {
		if os.Getenv(k) != "" {
			logger.Warnw("the DHT sidecar settings are no longer used: a crawler on another machine or behind a VPN is now a DHT node "+
				"(Settings › Network › DHT nodes). An old sidecar still works but no longer shows on the dashboard; remove "+k, "setting", k)
		}
	}
}

func newAPI(s *Store, direct dhtcrawler.Store, cfg dhtcrawler.Config, logger *zap.SugaredLogger) *api {
	return &api{
		store:    s,
		direct:   direct,
		cfg:      cfg,
		logger:   logger.Named("dht_nodes"),
		limiters: map[int]*rate.Limiter{},
		rate:     nodeRate,
		burst:    nodeBurst,
	}
}

type api struct {
	store  *Store
	direct dhtcrawler.Store
	cfg    dhtcrawler.Config
	logger *zap.SugaredLogger

	localActive *concurrency.AtomicValue[bool]
	rates       nodeRates

	mu       sync.Mutex
	limiters map[int]*rate.Limiter
	rate     rate.Limit
	burst    int
}

func (*api) Key() string { return "dht_nodes_api" }

func (a *api) Apply(e *gin.Engine) error {
	n := e.Group(APIPrefix, a.nodeAuth)
	n.POST("/hello", a.hello)
	n.POST("/heartbeat", a.heartbeat)
	n.POST("/triage", a.triage)
	n.POST("/torrents", a.torrents)
	n.POST("/scrapes", a.scrapes)
	n.POST("/block", a.block)

	m := e.Group("/api/dht-nodes")
	m.GET("", a.list)
	m.POST("", a.create)
	m.PATCH("/:id", a.update)
	m.POST("/:id/token", a.rotate)
	m.DELETE("/:id", a.remove)

	return nil
}

// settingsFor is what a node is told to do.
func (a *api) settingsFor(n Node) Settings {
	sf := a.cfg.ScalingFactor
	if n.ScalingFactor != nil {
		sf = uint(*n.ScalingFactor)
	}

	return Settings{
		Paused:             n.Paused,
		ScalingFactor:      max(sf, 1),
		SaveFilesThreshold: a.cfg.SaveFilesThreshold,
		SavePieces:         a.cfg.SavePieces,
		HeartbeatSeconds:   int(HeartbeatInterval / time.Second),
	}
}

func fail(c *gin.Context, status int, msg string) {
	c.AbortWithStatusJSON(status, ErrorResponse{Error: msg})
}

const nodeKey = "dht_node"

// nodeAuth accepts only a node token. Sessions, the API key and the local
// network bypass do not open these calls (the auth middleware leaves the
// prefix to this check).
func (a *api) nodeAuth(c *gin.Context) {
	h := c.GetHeader("Authorization")
	if !strings.HasPrefix(h, "Bearer ") {
		c.Header("WWW-Authenticate", "Bearer")
		fail(c, http.StatusUnauthorized, "missing node token")

		return
	}

	n, err := a.store.Authenticate(c.Request.Context(), strings.TrimSpace(h[len("Bearer "):]))
	if err != nil {
		if errors.Is(err, ErrUnknownToken) {
			c.Header("WWW-Authenticate", "Bearer")
			fail(c, http.StatusUnauthorized, err.Error())

			return
		}

		fail(c, http.StatusServiceUnavailable, err.Error())

		return
	}

	if !a.limiter(n.ID).Allow() {
		c.Header("Retry-After", "1")
		fail(c, http.StatusTooManyRequests, "too many requests from this node")

		return
	}

	c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, MaxBodyBytes)
	c.Set(nodeKey, n)
	c.Next()
}

func (a *api) limiter(id int) *rate.Limiter {
	a.mu.Lock()
	defer a.mu.Unlock()

	l, ok := a.limiters[id]
	if !ok {
		l = rate.NewLimiter(a.rate, a.burst)
		a.limiters[id] = l
	}

	return l
}

func nodeOf(c *gin.Context) Node {
	n, _ := c.Get(nodeKey)
	return n.(Node)
}

func bind(c *gin.Context, v any) bool {
	if err := json.NewDecoder(c.Request.Body).Decode(v); err != nil {
		fail(c, http.StatusBadRequest, "invalid request body: "+err.Error())
		return false
	}

	return true
}

// --- node calls ---

func (a *api) seen(c *gin.Context, n Node, version string, stats json.RawMessage) {
	// A failed bookkeeping write must not fail the node's call.
	if err := a.store.Seen(c.Request.Context(), n.ID, version, c.ClientIP(), stats); err != nil {
		a.logger.Warnw("recording node check-in failed", "node", n.Name, "error", err)
	}
}

func (a *api) hello(c *gin.Context) {
	var req HelloRequest
	if !bind(c, &req) {
		return
	}

	n := nodeOf(c)

	if req.Protocol != ProtocolVersion {
		fail(c, http.StatusConflict, "node speaks protocol "+strconv.Itoa(req.Protocol)+
			", this install speaks "+strconv.Itoa(ProtocolVersion)+": run the same bitmagnet version on both")

		return
	}

	a.seen(c, n, req.Version, nil)
	a.logger.Infow("dht node connected", "node", n.Name, "version", req.Version, "address", c.ClientIP())

	c.JSON(http.StatusOK, HelloResponse{
		NodeID:   n.ID,
		Name:     n.Name,
		Protocol: ProtocolVersion,
		Settings: a.settingsFor(n),
	})
}

func (a *api) heartbeat(c *gin.Context) {
	var req HeartbeatRequest
	if !bind(c, &req) {
		return
	}

	n := nodeOf(c)

	stats, _ := json.Marshal(req.Stats)
	a.seen(c, n, req.Version, stats)

	c.JSON(http.StatusOK, HeartbeatResponse{Settings: a.settingsFor(n)})
}

func (a *api) triage(c *gin.Context) {
	var req TriageRequest
	if !bind(c, &req) {
		return
	}

	if len(req.Hashes) > MaxTriageHashes {
		fail(c, http.StatusRequestEntityTooLarge, "at most "+strconv.Itoa(MaxTriageHashes)+" hashes per call")
		return
	}

	// A paused node gets nothing to do; it can still send what it buffered.
	if nodeOf(c).Paused {
		c.JSON(http.StatusOK, TriageResponse{})
		return
	}

	actions, err := a.direct.Triage(c.Request.Context(), req.Hashes)
	if err != nil {
		fail(c, http.StatusServiceUnavailable, err.Error())
		return
	}

	out := TriageResponse{GetPeers: []protocol.ID{}, Scrape: []protocol.ID{}}

	for h, act := range actions {
		switch act {
		case dhtcrawler.TriageGetPeers:
			out.GetPeers = append(out.GetPeers, h)
		case dhtcrawler.TriageScrape:
			out.Scrape = append(out.Scrape, h)
		case dhtcrawler.TriageSkip:
		}
	}

	c.JSON(http.StatusOK, out)
}

func (a *api) torrents(c *gin.Context) {
	var req TorrentsRequest
	if !bind(c, &req) {
		return
	}

	if len(req.Torrents) > MaxTorrents {
		fail(c, http.StatusRequestEntityTooLarge, "at most "+strconv.Itoa(MaxTorrents)+" torrents per call")
		return
	}

	n := nodeOf(c)
	batch := make([]model.Torrent, 0, len(req.Torrents))

	for _, w := range req.Torrents {
		t, err := w.ToModel(a.cfg.SaveFilesThreshold, a.cfg.SavePieces)
		if err != nil {
			// One bad torrent does not cost the node the rest of its batch.
			a.logger.Debugw("rejected torrent from node", "node", n.Name, "error", err)
			continue
		}

		batch = append(batch, t)
	}

	res, err := a.direct.PersistTorrents(c.Request.Context(), batch)
	if err != nil {
		fail(c, http.StatusServiceUnavailable, err.Error())
		return
	}

	a.rates.add(n.ID, res.Persisted, time.Now())

	if err := a.store.AddCounts(c.Request.Context(), n.ID, res.Persisted, 0); err != nil {
		a.logger.Warnw("counting node torrents failed", "node", n.Name, "error", err)
	}

	c.JSON(http.StatusOK, TorrentsResponse{Persisted: res.Persisted, SkippedStorageLimit: res.SkippedStorageLimit})
}

func (a *api) scrapes(c *gin.Context) {
	var req ScrapesRequest
	if !bind(c, &req) {
		return
	}

	if len(req.Scrapes) > MaxScrapes {
		fail(c, http.StatusRequestEntityTooLarge, "at most "+strconv.Itoa(MaxScrapes)+" scrapes per call")
		return
	}

	batch := make([]dhtcrawler.Scrape, 0, len(req.Scrapes))
	for _, s := range req.Scrapes {
		batch = append(batch, dhtcrawler.Scrape{InfoHash: s.InfoHash, Seeders: s.Seeders, Leechers: s.Leechers})
	}

	saved, err := a.direct.PersistScrapes(c.Request.Context(), batch)
	if err != nil {
		fail(c, http.StatusServiceUnavailable, err.Error())
		return
	}

	n := nodeOf(c)
	if err := a.store.AddCounts(c.Request.Context(), n.ID, 0, saved); err != nil {
		a.logger.Warnw("counting node scrapes failed", "node", n.Name, "error", err)
	}

	c.JSON(http.StatusOK, ScrapesResponse{Saved: saved})
}

func (a *api) block(c *gin.Context) {
	var req BlockRequest
	if !bind(c, &req) {
		return
	}

	if len(req.Hashes) > MaxBlock {
		fail(c, http.StatusRequestEntityTooLarge, "at most "+strconv.Itoa(MaxBlock)+" hashes per call")
		return
	}

	if err := a.direct.Block(c.Request.Context(), req.Hashes); err != nil {
		fail(c, http.StatusServiceUnavailable, err.Error())
		return
	}

	c.Status(http.StatusNoContent)
}

// --- management (Settings › Network › DHT nodes) ---

// NodeView is a node as the settings page shows it.
type NodeView struct {
	Node
	Online bool `json:"online"`
	// TorrentsLastHour counts torrents saved from this node in the last hour
	// (kept in memory; it starts again from zero when the main restarts).
	TorrentsLastHour int  `json:"torrentsLastHour"`
	ScalingInUse     uint `json:"scalingFactorInUse"`
	FollowsDefault   bool `json:"followsDefault"`
}

func (a *api) view(n Node) NodeView {
	return NodeView{
		Node:             n,
		Online:           isOnline(n, time.Now()),
		TorrentsLastHour: a.rates.lastHour(n.ID, time.Now()),
		ScalingInUse:     a.settingsFor(n).ScalingFactor,
		FollowsDefault:   n.ScalingFactor == nil,
	}
}

func (a *api) list(c *gin.Context) {
	nodes, err := a.store.List(c.Request.Context())
	if err != nil {
		fail(c, http.StatusInternalServerError, err.Error())
		return
	}

	out := make([]NodeView, 0, len(nodes))
	for _, n := range nodes {
		out = append(out, a.view(n))
	}

	c.JSON(http.StatusOK, gin.H{
		"nodes":                out,
		"defaultScalingFactor": a.cfg.ScalingFactor,
		"localCrawler":         a.localActive != nil && a.localActive.Get(),
		"apiPrefix":            APIPrefix,
	})
}

func (a *api) create(c *gin.Context) {
	var req struct {
		Name string `json:"name"`
	}

	c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, 4096)
	if !bind(c, &req) {
		return
	}

	n, token, err := a.store.Create(c.Request.Context(), req.Name)
	if err != nil {
		a.respondErr(c, err)
		return
	}

	a.logger.Infow("dht node added", "node", n.Name)
	c.JSON(http.StatusCreated, gin.H{"node": a.view(n), "token": token})
}

func idParam(c *gin.Context) (int, bool) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil || id <= 0 {
		fail(c, http.StatusBadRequest, "bad node id")
		return 0, false
	}

	return id, true
}

func (a *api) update(c *gin.Context) {
	id, ok := idParam(c)
	if !ok {
		return
	}

	var p Patch

	c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, 4096)
	if !bind(c, &p) {
		return
	}

	n, err := a.store.Update(c.Request.Context(), id, p)
	if err != nil {
		a.respondErr(c, err)
		return
	}

	c.JSON(http.StatusOK, a.view(n))
}

func (a *api) rotate(c *gin.Context) {
	id, ok := idParam(c)
	if !ok {
		return
	}

	token, err := a.store.RotateToken(c.Request.Context(), id)
	if err != nil {
		a.respondErr(c, err)
		return
	}

	c.JSON(http.StatusOK, gin.H{"token": token})
}

func (a *api) remove(c *gin.Context) {
	id, ok := idParam(c)
	if !ok {
		return
	}

	if err := a.store.Delete(c.Request.Context(), id); err != nil {
		a.respondErr(c, err)
		return
	}

	a.mu.Lock()
	delete(a.limiters, id)
	a.mu.Unlock()
	a.rates.forget(id)

	c.Status(http.StatusNoContent)
}

func (a *api) respondErr(c *gin.Context, err error) {
	switch {
	case errors.Is(err, ErrNotFound):
		fail(c, http.StatusNotFound, err.Error())
	case errors.Is(err, ErrInvalid):
		fail(c, http.StatusBadRequest, "name must be 1-80 characters and crawl speed 1-100")
	default:
		fail(c, http.StatusInternalServerError, err.Error())
	}
}
