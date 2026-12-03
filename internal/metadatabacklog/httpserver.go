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
	typesMu       sync.Mutex
	typesAt       time.Time
	typesMemo     []TypeCount
	typesCounting bool
}

// typeCountsTTL is how long the per-type counts are reused.
const typeCountsTTL = 2 * time.Minute

// typeCountsTimeout caps one background count.
const typeCountsTimeout = 5 * time.Minute

// typeCounts returns the last per-type counts at once and, when they are stale
// or for other types, recounts in the background. Counting a large backlog
// takes several seconds: done in the request, a page polling every few seconds
// would cancel it each time and never get an answer.
func (o *httpOption) typeCounts(types []string) []TypeCount {
	o.typesMu.Lock()
	defer o.typesMu.Unlock()

	fresh := time.Since(o.typesAt) < typeCountsTTL && sameTypes(o.typesMemo, types)
	if !fresh && !o.typesCounting {
		o.typesCounting = true

		go o.countTypes(append([]string{}, types...))
	}

	return o.typesMemo
}

func (o *httpOption) countTypes(types []string) {
	ctx, cancel := context.WithTimeout(context.Background(), typeCountsTimeout)
	defer cancel()

	counts, err := o.store.CountsByType(ctx, types)

	o.typesMu.Lock()
	defer o.typesMu.Unlock()

	o.typesCounting = false

	if err != nil {
		o.logger.Warnw("metadata backlog: could not count by type", "error", err)
		return
	}

	o.typesMemo, o.typesAt = counts, time.Now()
}

// forgetTypeCounts makes the next status count again, after torrents were added.
func (o *httpOption) forgetTypeCounts() {
	o.typesMu.Lock()
	o.typesAt = time.Time{}
	o.typesMu.Unlock()
}

func sameTypes(counts []TypeCount, types []string) bool {
	if len(counts) != len(types) {
		return false
	}

	for i, c := range counts {
		if c.Type != types[i] {
			return false
		}
	}

	return true
}

func (*httpOption) Key() string { return "metadata_backlog_api" }

type statusResponse struct {
	// Counts cover the chosen types only: what lookups are working through.
	Counts
	Snapshot
	Speed  string `json:"speed"`
	Paused bool   `json:"paused"`
	// PerDay is the pace at this speed when running, paused or not.
	PerDay    int     `json:"perDay"`
	DaysLeft  float64 `json:"daysLeft,omitempty"`
	Enqueuing bool    `json:"enqueuing"`
	// Types are the content types chosen for lookups (empty: all); Eligible
	// those an enabled agent looks up; ByType the backlog of each eligible type.
	Types    []string                      `json:"types"`
	Eligible []string                      `json:"eligible"`
	ByType   []TypeCount                   `json:"byType"`
	Blocked  []metadataagents.BacklogBlock `json:"blocked"`
}

// Bulk actions on the backlog.
const (
	ActionQueue = "queue" // add unmatched torrents not in the backlog yet
	ActionRetry = "retry" // put torrents parked as no_match back in line
)

type enqueueRequest struct {
	Action string `json:"action"`
	// Types to act on; each must be one an agent looks up.
	Types []string `json:"types"`
	// Preview only counts; nothing changes.
	Preview bool `json:"preview"`
}

// eligibleOnly keeps the requested types an agent looks up.
func eligibleOnly(requested, eligible []string) []string {
	out := []string{}
	for _, t := range requested {
		for _, e := range eligible {
			if t == e {
				out = append(out, t)
				break
			}
		}
	}

	return out
}

func (o *httpOption) Apply(e *gin.Engine) error {
	g := e.Group("/api/metadata/backlog")

	g.GET("", func(c *gin.Context) {
		cfg := o.trickle.Config()
		eligible := metadataagents.EligibleTypes()
		selected := cfg.Selected(eligible)

		counts, err := o.store.Counts(c.Request.Context(), selected)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		running := cfg
		running.Paused = false

		resp := statusResponse{
			Counts:    counts,
			Snapshot:  o.trickle.Snapshot(),
			Speed:     cfg.Speed,
			Paused:    cfg.Paused,
			PerDay:    running.PerDay(),
			Enqueuing: o.running.Load(),
			Types:     append([]string{}, cfg.Types...),
			Eligible:  eligible,
			ByType:    o.typeCounts(eligible),
			Blocked:   []metadataagents.BacklogBlock{},
		}

		if o.chain != nil {
			blocked := o.chain.BacklogBlocked(c.Request.Context(), selected)
			for _, t := range selected {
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
		if err := c.ShouldBindJSON(&req); err != nil || (req.Action != ActionQueue && req.Action != ActionRetry) {
			c.JSON(http.StatusBadRequest, gin.H{"error": "action must be \"queue\" or \"retry\""})
			return
		}

		types := eligibleOnly(req.Types, metadataagents.EligibleTypes())
		if len(types) == 0 {
			c.JSON(http.StatusBadRequest, gin.H{"error": "choose at least one type a metadata server looks up"})
			return
		}

		if req.Preview {
			count := o.store.CountNotQueued
			if req.Action == ActionRetry {
				count = o.store.CountNoMatch
			}

			n, err := count(c.Request.Context(), types)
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

		// Millions of rows can take a while: run it in the background.
		go func() {
			defer o.running.Store(false)
			defer o.forgetTypeCounts()

			var (
				n   int64
				err error
			)
			if req.Action == ActionRetry {
				n, err = o.store.RetryNoMatch(context.Background(), types)
			} else {
				n, err = o.store.QueueUnmatched(context.Background(), types, ReasonBackfill)
			}

			if err != nil {
				o.logger.Errorw("metadata backlog: bulk action failed", "action", req.Action, "types", types, "error", err)
				return
			}

			o.logger.Infow("metadata backlog: torrents added", "action", req.Action, "types", types, "added", n)
		}()

		c.JSON(http.StatusAccepted, gin.H{"status": "started"})
	})

	return nil
}
