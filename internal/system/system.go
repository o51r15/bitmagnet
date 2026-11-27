// Package system exposes process-level controls to the web UI: version and
// worker information, and a self-restart used after settings change.
package system

import (
	"net/http"
	"os"
	"sync"
	"syscall"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/config"
	"github.com/bitmagnet-io/bitmagnet/internal/httpserver"
	"github.com/bitmagnet-io/bitmagnet/internal/storageguard"
	"github.com/bitmagnet-io/bitmagnet/internal/version"
	"github.com/bitmagnet-io/bitmagnet/internal/worker"
	"github.com/gin-gonic/gin"
	"go.uber.org/fx"
	"go.uber.org/zap"
)

type Params struct {
	fx.In
	Resolved config.ResolvedConfig
	Logger   *zap.SugaredLogger
	Storage  *storageguard.Guard `optional:"true"`
}

type Result struct {
	fx.Out
	Option   httpserver.Option `group:"http_server_options"`
	Registry *RegistryRef
}

// RegistryRef is filled in after construction: the worker registry depends on
// the HTTP server, which depends on these routes.
type RegistryRef struct {
	mu  sync.RWMutex
	reg worker.Registry
}

func (r *RegistryRef) set(reg worker.Registry) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.reg = reg
}

func (r *RegistryRef) workers() []worker.Worker {
	r.mu.RLock()
	defer r.mu.RUnlock()

	if r.reg == nil {
		return nil
	}

	return r.reg.Workers()
}

// Module provides the routes and wires the worker registry in afterwards.
func Module() fx.Option {
	return fx.Options(
		fx.Provide(New),
		fx.Invoke(func(ref *RegistryRef, reg worker.Registry) { ref.set(reg) }),
	)
}

func New(p Params) Result {
	ref := &RegistryRef{}

	return Result{Option: builder{p: p, ref: ref, startedAt: time.Now(), signal: signalSelf}, Registry: ref}
}

type builder struct {
	p         Params
	ref       *RegistryRef
	startedAt time.Time
	signal    func() error
}

func (builder) Key() string { return "system_api" }

type workerInfo struct {
	Key     string `json:"key"`
	Enabled bool   `json:"enabled"`
	Started bool   `json:"started"`
}

type info struct {
	Version       string       `json:"version"`
	StartedAt     time.Time    `json:"startedAt"`
	Workers       []workerInfo `json:"workers"`
	WorkersSource string       `json:"workersSource"`
	Database      *dbInfo      `json:"database,omitempty"`
}

type dbInfo struct {
	SizeBytes  uint64 `json:"sizeBytes"`
	LimitBytes uint64 `json:"limitBytes"` // 0 = storage guard off
	Paused     bool   `json:"paused"`     // new DHT torrents paused by the guard
}

// restartDelay lets the HTTP response reach the browser before shutdown.
const restartDelay = 500 * time.Millisecond

func (b builder) Apply(e *gin.Engine) error {
	g := e.Group("/api/system")

	g.GET("/info", func(c *gin.Context) {
		out := info{Version: version.GitTag, StartedAt: b.startedAt, WorkersSource: workersSource(b.p.Resolved)}
		for _, w := range b.ref.workers() {
			out.Workers = append(out.Workers, workerInfo{Key: w.Key(), Enabled: w.Enabled(), Started: w.Started()})
		}
		if g := b.p.Storage; g != nil {
			if size, ok := g.DisplaySize(c.Request.Context()); ok {
				out.Database = &dbInfo{SizeBytes: size, LimitBytes: g.Limit(), Paused: g.Exceeded()}
			}
		}
		c.JSON(http.StatusOK, out)
	})

	g.POST("/restart", func(c *gin.Context) {
		b.p.Logger.Warnw("restart requested from the web UI")
		c.JSON(http.StatusAccepted, gin.H{
			"status":  "restarting",
			"message": "bitmagnet is shutting down; Docker's restart policy starts it again",
		})
		go func() {
			time.Sleep(restartDelay)
			if err := b.signal(); err != nil {
				b.p.Logger.Errorw("restart failed", "error", err)
			}
		}()
	})

	return nil
}

// signalSelf sends SIGTERM to this process: the same graceful shutdown path
// as `docker stop`.
func signalSelf() error {
	proc, err := os.FindProcess(os.Getpid())
	if err != nil {
		return err
	}

	return proc.Signal(syscall.SIGTERM)
}

func workersSource(r config.ResolvedConfig) string {
	root, ok := r.NodeMap["workers"]
	if !ok {
		return "default"
	}

	switch key := root.ChildMap["enabled"].ResolverKey; key {
	case "":
		return "default"
	case "env", "database":
		return key
	default:
		return "config.yml"
	}
}
