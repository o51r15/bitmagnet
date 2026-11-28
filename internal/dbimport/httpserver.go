package dbimport

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"os"
	"runtime/debug"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/httpserver"
	"github.com/bitmagnet-io/bitmagnet/internal/importer"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/gin-gonic/gin"
	"go.uber.org/fx"
	"go.uber.org/zap"
	"gorm.io/gorm"
)

type Params struct {
	fx.In
	Config   Config
	Importer lazy.Lazy[importer.Importer]
	DB       lazy.Lazy[*gorm.DB]
	Logger   *zap.SugaredLogger
}

type Result struct {
	fx.Out
	Option httpserver.Option `group:"http_server_options"`
}

func NewHTTPServer(p Params) Result {
	return Result{
		Option: &handler{
			importer: p.Importer,
			uploads:  newUploadStore(p.Config.UploadDir, p.Config.MaxUploadBytes),
			jobs:     jobStore{db: p.DB},
			logger:   p.Logger.Named("dbimport"),
		},
	}
}

// removal is a running or finished "remove this import".
type removal struct {
	Source  string `json:"source"`
	Name    string `json:"name"`
	Links   int64  `json:"links"`
	Deleted int64  `json:"deleted"`
	Total   int64  `json:"total"`
	Running bool   `json:"running"`
	Error   string `json:"error,omitempty"`
}

type handler struct {
	importer lazy.Lazy[importer.Importer]
	uploads  uploadStore
	jobs     jobStore
	logger   *zap.SugaredLogger

	// one import or removal at a time
	mu      sync.Mutex
	current *Job
	cancel  context.CancelFunc
	removal *removal
}

func (*handler) Key() string { return "dbimport_api" }

func (h *handler) Apply(e *gin.Engine) error {
	// Leftovers from before a restart: uploads are gone with the old
	// process, and a job that was running did not finish.
	go func() {
		if err := h.uploads.clear(); err != nil {
			h.logger.Warnw("dbimport: could not clear old uploads", "dir", h.uploads.dir, "error", err)
		}

		if err := h.jobs.interrupted(context.Background()); err != nil {
			h.logger.Warnw("dbimport: could not update interrupted imports", "error", err)
		}

		// Uploads that were checked but never imported are dropped after a day.
		for range time.Tick(time.Hour) {
			current := h.snapshot()

			for _, u := range h.uploads.list() {
				inUse := current != nil && current.Running() && current.FileName == u.FileName
				if !inUse && time.Since(u.Created) > 24*time.Hour {
					h.uploads.remove(u.ID)
				}
			}
		}
	}()

	g := e.Group("/api/import")
	g.POST("/upload", h.handleUpload)
	g.GET("/uploads", h.handleUploads)
	g.POST("/uploads/:id/analyze", h.handleAnalyze)
	g.DELETE("/uploads/:id", h.handleDiscard)
	g.POST("/execute", h.handleExecute)
	g.POST("/cancel", h.handleCancel)
	g.GET("/status", h.handleStatus)
	g.GET("/sources/:source/removal", h.handleRemovalPreview)
	g.POST("/sources/:source/remove", h.handleRemove)

	return nil
}

func fail(c *gin.Context, code int, msg string) {
	c.JSON(code, gin.H{"error": msg})
}

func (h *handler) busy() bool {
	h.mu.Lock()
	defer h.mu.Unlock()

	return (h.current != nil && h.current.Running()) || (h.removal != nil && h.removal.Running)
}

// handleUpload saves the file once and analyses it.
func (h *handler) handleUpload(c *gin.Context) {
	file, header, err := c.Request.FormFile("file")
	if err != nil {
		fail(c, http.StatusBadRequest, "no file uploaded")
		return
	}
	defer file.Close()

	u, err := h.uploads.save(header.Filename, file)
	if err != nil {
		if errors.Is(err, ErrTooLarge) {
			fail(c, http.StatusRequestEntityTooLarge,
				fmt.Sprintf("the file is larger than the upload limit of %d bytes (Settings > Storage > db_import)", h.uploads.limit))

			return
		}

		h.logger.Errorw("dbimport: saving upload failed", "error", err)
		fail(c, http.StatusInternalServerError, "the file could not be saved: "+err.Error())

		return
	}

	h.analyzeAndRespond(c, u, "")
}

func (h *handler) analyzeAndRespond(c *gin.Context, u Upload, table string) {
	a, err := h.uploads.analyze(u, table)
	if err != nil {
		u.Error = err.Error()
	} else {
		u.Error = ""
		u.Analysis = &a
	}

	if werr := h.uploads.writeMeta(u); werr != nil {
		h.logger.Warnw("dbimport: could not save upload details", "error", werr)
	}

	c.JSON(http.StatusOK, u)
}

func (h *handler) handleUploads(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"uploads": h.uploads.list()})
}

func (h *handler) handleAnalyze(c *gin.Context) {
	u, err := h.uploads.get(c.Param("id"))
	if err != nil {
		fail(c, http.StatusNotFound, "upload not found")
		return
	}

	var req struct {
		Table string `json:"table"`
	}
	_ = c.ShouldBindJSON(&req)

	h.analyzeAndRespond(c, u, req.Table)
}

func (h *handler) handleDiscard(c *gin.Context) {
	h.uploads.remove(c.Param("id"))
	c.Status(http.StatusNoContent)
}

type executeRequest struct {
	UploadID   string   `json:"uploadId"`
	SourceName string   `json:"sourceName"`
	Categories []string `json:"categories"` // empty = all
	Table      string   `json:"table"`
}

func (h *handler) handleExecute(c *gin.Context) {
	var req executeRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		fail(c, http.StatusBadRequest, "bad request")
		return
	}

	sourceName := strings.TrimSpace(req.SourceName)
	if !isValidSourceName(sourceName) {
		fail(c, http.StatusBadRequest, "the source name may use letters, numbers, hyphens and underscores (up to 64)")
		return
	}

	u, err := h.uploads.get(req.UploadID)
	if err != nil {
		fail(c, http.StatusNotFound, "upload not found; upload the file again")
		return
	}

	table := req.Table
	if table == "" && u.Analysis != nil {
		table = u.Analysis.Table
	}

	catFilter := make(map[string]bool)
	for _, cat := range req.Categories {
		catFilter[strings.ToLower(strings.TrimSpace(cat))] = true
	}

	now := time.Now()
	job := &Job{
		ID:         fmt.Sprintf("import-%s-%d", sourceName, now.Unix()),
		Source:     "import-" + sourceName,
		SourceName: sourceName,
		FileName:   u.FileName,
		Format:     string(u.Format),
		Table:      table,
		Phase:      PhaseImporting,
		BytesTotal: u.Size,
		StartedAt:  now,
	}

	ctx, cancel := context.WithCancel(context.Background())

	h.mu.Lock()
	if (h.current != nil && h.current.Running()) || (h.removal != nil && h.removal.Running) {
		h.mu.Unlock()
		cancel()
		fail(c, http.StatusConflict, "an import or removal is already running")

		return
	}

	h.current, h.cancel = job, cancel
	h.mu.Unlock()

	if err := h.jobs.save(ctx, *job); err != nil {
		h.logger.Warnw("dbimport: could not record the import", "error", err)
	}

	go h.runImport(ctx, job, u, table, catFilter)

	c.JSON(http.StatusAccepted, gin.H{"job": h.snapshot()})
}

func (h *handler) handleCancel(c *gin.Context) {
	h.mu.Lock()
	cancel := h.cancel
	h.mu.Unlock()

	if cancel != nil {
		cancel()
	}

	c.Status(http.StatusNoContent)
}

func (h *handler) snapshot() *Job {
	h.mu.Lock()
	defer h.mu.Unlock()

	if h.current == nil {
		return nil
	}

	j := *h.current

	return &j
}

func (h *handler) update(job *Job, fn func(*Job)) {
	h.mu.Lock()
	fn(job)
	h.mu.Unlock()
}

// runImport reads the upload and hands rows to the importer.
func (h *handler) runImport(ctx context.Context, job *Job, u Upload, table string, catFilter map[string]bool) {
	defer h.uploads.remove(u.ID)

	finish := func(phase, errMsg string) {
		now := time.Now()

		h.update(job, func(j *Job) {
			j.Phase, j.Error, j.FinishedAt = phase, errMsg, &now
		})

		if err := h.jobs.save(context.Background(), *h.snapshot()); err != nil {
			h.logger.Warnw("dbimport: could not record the import result", "error", err)
		}

		h.mu.Lock()
		h.cancel = nil
		h.mu.Unlock()
	}

	// A crash in a parser must fail this job, not take the whole app down.
	defer func() {
		if r := recover(); r != nil {
			h.logger.Errorw("dbimport: import crashed", "panic", r, "stack", string(debug.Stack()))
			finish(PhaseFailed, fmt.Sprintf("the import stopped unexpectedly: %v", r))
		}
	}()

	imp, err := h.importer.Get()
	if err != nil {
		finish(PhaseFailed, "the importer is unavailable")
		return
	}

	ai := imp.New(context.Background(), importer.Info{ID: job.ID, NameOnly: true})

	var (
		handed, skipped atomic.Int64
		importErr       atomic.Value
		bytesRead       *atomic.Int64
	)

	filterActive := len(catFilter) > 0

	callback := func(item ParsedItem) error {
		if ctx.Err() != nil {
			return errStop
		}

		if v := importErr.Load(); v != nil {
			return errStop
		}

		if filterActive && !catFilter[categoryKey(item)] {
			skipped.Add(1)
			return nil
		}

		id, err := protocol.ParseID(item.InfoHash)
		if err != nil {
			skipped.Add(1)
			return nil
		}

		if err := ai.Import(importer.Item{
			Source:      job.Source,
			SourceName:  job.SourceName,
			InfoHash:    id,
			Name:        cleanText(item.Name),
			Size:        item.Size,
			ContentType: item.ContentType,
			PublishedAt: item.PublishedAt,
		}); err != nil {
			importErr.Store(err)
			return errStop
		}

		handed.Add(1)

		return nil
	}

	// progress for the page, saved now and then for the history
	stopProgress := make(chan struct{})

	go func() {
		t := time.NewTicker(2 * time.Second)
		defer t.Stop()

		last := time.Now()

		for {
			select {
			case <-stopProgress:
				return
			case <-t.C:
				saved, merged := stats(ai)

				h.update(job, func(j *Job) {
					j.Imported, j.Merged, j.Skipped = saved, merged, skipped.Load()
					if bytesRead != nil {
						j.BytesRead = bytesRead.Load()
					}
				})

				if time.Since(last) > 30*time.Second {
					last = time.Now()
					_ = h.jobs.save(context.Background(), *h.snapshot())
				}
			}
		}
	}()

	var (
		tables   []TableStats
		parseErr error
	)

	if u.Format == FormatSQLite {
		tables, parseErr = ParseSQLite(h.uploads.dataPath(u.ID), Options{Table: table}, callback)
	} else {
		f, plain, n, err := h.uploads.open(u)
		if err != nil {
			close(stopProgress)
			finish(PhaseFailed, "the uploaded file could not be opened: "+err.Error())

			return
		}

		bytesRead = n
		tables, parseErr = ParseStream(u.Format, plain, Options{Table: table}, callback)
		f.Close()
	}

	// Wait for every batch, then count what the database refused.
	ai.Drain()
	closeErr := ai.Close()
	close(stopProgress)

	failed, firstFailure := countFailed(closeErr)
	saved, merged := stats(ai)

	var bad int64
	for _, t := range tables {
		bad += t.Bad
	}

	h.update(job, func(j *Job) {
		j.Imported, j.Merged, j.Failed = saved, merged, failed
		j.Skipped = skipped.Load() + bad
		j.BytesRead = j.BytesTotal
	})

	if v := importErr.Load(); v != nil {
		finish(PhaseFailed, fmt.Sprintf("import error: %v", v))
		return
	}

	var warnings []string
	if failed > 0 {
		warnings = append(warnings, fmt.Sprintf("%d rows could not be saved (%s)", failed, firstFailure))
	}

	if bad > 0 {
		warnings = append(warnings, fmt.Sprintf("%d rows had no usable info hash", bad))
	}

	if parseErr != nil {
		warnings = append(warnings, fmt.Sprintf("stopped reading the file early (%v); rows before that point were imported", parseErr))
	}

	h.update(job, func(j *Job) { j.Warning = strings.Join(warnings, "; ") })

	switch {
	case ctx.Err() != nil:
		finish(PhaseCancelled, "")
	case saved <= 0 && failed > 0:
		finish(PhaseFailed, fmt.Sprintf("none of the %d rows could be saved: %s", failed, firstFailure))
	case saved <= 0 && parseErr != nil:
		finish(PhaseFailed, fmt.Sprintf("the file could not be read: %v", parseErr))
	case saved <= 0:
		finish(PhaseFailed, "no torrents with an info hash were found in the file")
	default:
		finish(PhaseComplete, "")
	}

	final := h.snapshot()
	h.logger.Infow("dbimport: import finished",
		"source", final.Source, "job_id", final.ID, "phase", final.Phase,
		"imported", final.Imported, "merged", final.Merged, "failed", final.Failed, "skipped", final.Skipped,
		"warning", final.Warning, "duration", time.Since(final.StartedAt).String())
}

func stats(ai importer.ActiveImport) (int64, int64) {
	if s, ok := ai.(interface{ Stats() (int64, int64) }); ok {
		return s.Stats()
	}

	return 0, 0
}

// countFailed adds up the rows the database refused, and returns the first
// refusal's message for the warning.
func countFailed(err error) (int64, string) {
	var ie importer.ImportErrors
	if err == nil || !errors.As(err, &ie) {
		if err != nil {
			return 0, err.Error()
		}

		return 0, ""
	}

	var n int64
	for _, e := range ie {
		n += int64(len(e.Items))
	}

	first := ""
	if len(ie) > 0 && ie[0].Err != nil {
		first = ie[0].Err.Error()
	}

	return n, first
}

func (h *handler) handleStatus(c *gin.Context) {
	history, err := h.jobs.list(c.Request.Context(), 50)
	if err != nil {
		h.logger.Warnw("dbimport: could not read import history", "error", err)
	}

	sources, _ := h.jobs.sources(c.Request.Context())
	job := h.snapshot()

	h.mu.Lock()
	var rem *removal
	if h.removal != nil {
		r := *h.removal
		rem = &r
	}
	h.mu.Unlock()

	c.JSON(http.StatusOK, gin.H{
		"active":  job != nil && job.Running(),
		"job":     job,
		"history": history,
		"sources": sources,
		"removal": rem,
		"uploads": h.uploads.list(),
	})
}

func sourceParam(c *gin.Context) (string, bool) {
	s := c.Param("source")
	if !strings.HasPrefix(s, "import-") || !isValidSourceName(strings.TrimPrefix(s, "import-")) {
		fail(c, http.StatusBadRequest, "only imported sources can be removed")
		return "", false
	}

	return s, true
}

func (h *handler) handleRemovalPreview(c *gin.Context) {
	source, ok := sourceParam(c)
	if !ok {
		return
	}

	ctx, cancel := context.WithTimeout(c.Request.Context(), 2*time.Minute)
	defer cancel()

	counts, err := h.jobs.countRemoval(ctx, source)
	if err != nil {
		fail(c, http.StatusInternalServerError, err.Error())
		return
	}

	c.JSON(http.StatusOK, counts)
}

func (h *handler) handleRemove(c *gin.Context) {
	source, ok := sourceParam(c)
	if !ok {
		return
	}

	name := strings.TrimPrefix(source, "import-")

	var req struct {
		Confirm string `json:"confirm"`
	}
	_ = c.ShouldBindJSON(&req)

	if strings.TrimSpace(req.Confirm) != name {
		fail(c, http.StatusBadRequest, "type the source name to confirm")
		return
	}

	ctx, cancel := context.WithTimeout(c.Request.Context(), 2*time.Minute)
	counts, err := h.jobs.countRemoval(ctx, source)

	cancel()

	if err != nil {
		fail(c, http.StatusInternalServerError, err.Error())
		return
	}

	r := &removal{Source: source, Name: name, Total: counts.Links, Running: true}

	h.mu.Lock()
	if (h.current != nil && h.current.Running()) || (h.removal != nil && h.removal.Running) {
		h.mu.Unlock()
		fail(c, http.StatusConflict, "an import or removal is already running")

		return
	}

	h.removal = r
	h.mu.Unlock()

	go func() {
		links, deleted, err := h.jobs.remove(context.Background(), source, func(l, d int64) {
			h.mu.Lock()
			r.Links, r.Deleted = l, d
			h.mu.Unlock()
		})

		h.mu.Lock()
		r.Links, r.Deleted, r.Running = links, deleted, false
		if err != nil {
			r.Error = err.Error()
		}
		h.mu.Unlock()

		if err != nil {
			h.logger.Errorw("dbimport: removing an import failed", "source", source, "error", err)
			return
		}

		if db, dbErr := h.jobs.db.Get(); dbErr == nil {
			_ = db.Exec(`UPDATE import_jobs SET phase = ?, removed = ? WHERE source = ? AND phase IN ('complete', 'failed', 'cancelled')`,
				PhaseRemoved, deleted, source).Error
		}

		h.logger.Infow("dbimport: import removed", "source", source, "links", links, "torrents_deleted", deleted)
	}()

	c.JSON(http.StatusAccepted, gin.H{"removal": r})
}

// isValidSourceName allows only safe characters for source keys.
func isValidSourceName(s string) bool {
	for _, r := range s {
		if (r < 'a' || r > 'z') && (r < 'A' || r > 'Z') && (r < '0' || r > '9') && r != '-' && r != '_' {
			return false
		}
	}

	return len(s) > 0 && len(s) <= 64
}

var _ = os.Remove
