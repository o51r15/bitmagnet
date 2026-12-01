package metadatabacklog

import (
	"context"
	"net/http"
	"sync"
	"sync/atomic"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/metadataagents"

	"github.com/gin-gonic/gin"
	"go.uber.org/zap"
)

type httpOption struct {
	store   Store
	trickle *Trickle
	chain   *metadataagents.Chain
	logger  *zap.SugaredLogger
	running atomic.Bool

	// Counting every type of a large backlog takes a second or two: cached.
	typesMu   sync.Mutex
	typesAt   time.Time
	typesMemo []TypeCount
}

// typeCountsTTL is how long the per-type counts are reused.
const typeCountsTTL = 2 * time.Minute

func (o *httpOption) typeCounts(ctx context.Context) []TypeCount {
	o.typesMu.Lock()
	defer o.typesMu.Unlock()

	if time.Since(o.typesAt) < typeCountsTTL {
		return o.typesMemo
	}

	counts, err := o.store.CountsByType(ctx)
	if err != nil {
		o.logger.Warnw("metadata backlog: could not count by type", "error", err)
		return o.typesMemo
	}

	o.typesMemo, o.typesAt = counts, time.Now()

	return counts
}

func (*httpOption) Key() string { return "metadata_backlog_api" }

type statusResponse struct {
	Counts
	Snapshot
	Speed     string  `json:"speed"`
	Paused    bool    `json:"paused"`
	PerDay    int     `json:"perDay"`
	DaysLeft  float64 `json:"daysLeft,omitempty"`
	Enqueuing bool    `json:"enqueuing"`
	// Types are the content types chosen for backfill (empty: all); Eligible
	// those an enabled agent looks up; ByType the backlog of each type.
	Types    []string                      `json:"types"`
	Eligible []string                      `json:"eligible"`
	ByType   []TypeCount                   `json:"byType"`
	Blocked  []metadataagents.BacklogBlock `json:"blocked"`
}

type enqueueRequest struct {
	// Scope: "imports" (backfill database imports) or "all" (re-check every unmatched torrent).
	Scope string `json:"scope"`
	// Preview only counts; nothing is added.
	Preview bool `json:"preview"`
}

func (o *httpOption) Apply(e *gin.Engine) error {
	g := e.Group("/api/metadata/backlog")

	g.GET("", func(c *gin.Context) {
		counts, err := o.store.Counts(c.Request.Context())
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		cfg := o.trickle.Config()
		eligible := metadataagents.EligibleTypes()
		resp := statusResponse{
			Counts:    counts,
			Snapshot:  o.trickle.Snapshot(),
			Speed:     cfg.Speed,
			Paused:    cfg.Paused,
			PerDay:    cfg.PerDay(),
			Enqueuing: o.running.Load(),
			Types:     append([]string{}, cfg.Types...),
			Eligible:  eligible,
			ByType:    o.typeCounts(c.Request.Context()),
			Blocked:   []metadataagents.BacklogBlock{},
		}

		if o.chain != nil {
			blocked := o.chain.BacklogBlocked(c.Request.Context(), cfg.Selected(eligible))
			for _, t := range cfg.Selected(eligible) {
				if b, ok := blocked[t]; ok {
					resp.Blocked = append(resp.Blocked, b)
				}
			}
		}

		if resp.PerDay > 0 && counts.Waiting > 0 {
			resp.DaysLeft = float64(counts.Waiting) / float64(resp.PerDay)
		}

		c.JSON(http.StatusOK, resp)
	})

	g.POST("/enqueue", func(c *gin.Context) {
		var req enqueueRequest
		if err := c.ShouldBindJSON(&req); err != nil || (req.Scope != ScopeImports && req.Scope != ScopeAll) {
			c.JSON(http.StatusBadRequest, gin.H{"error": "scope must be \"imports\" or \"all\""})
			return
		}

		if req.Preview {
			n, err := o.store.CountUnmatched(c.Request.Context(), req.Scope)
			if err != nil {
				c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
				return
			}

			c.JSON(http.StatusOK, gin.H{"count": n})

			return
		}

		if !o.running.CompareAndSwap(false, true) {
			c.JSON(http.StatusConflict, gin.H{"error": "already adding torrents to the backlog"})
			return
		}

		reason := ReasonBackfill
		if req.Scope == ScopeAll {
			reason = ReasonRecheck
		}

		// Millions of rows can take a while: run it in the background.
		go func() {
			defer o.running.Store(false)

			n, err := o.store.EnqueueUnmatched(context.Background(), req.Scope, reason)
			if err != nil {
				o.logger.Errorw("metadata backlog: enqueue failed", "scope", req.Scope, "error", err)
				return
			}

			o.logger.Infow("metadata backlog: torrents added", "scope", req.Scope, "added", n)
		}()

		c.JSON(http.StatusAccepted, gin.H{"status": "started"})
	})

	return nil
}
