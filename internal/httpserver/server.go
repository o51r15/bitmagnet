package httpserver

import (
	"context"
	"errors"
	"fmt"
	"net"
	"net/http"
	"sort"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/httpserver/ginzap"
	"github.com/bitmagnet-io/bitmagnet/internal/worker"
	"github.com/gin-gonic/gin"
	"go.uber.org/fx"
	"go.uber.org/zap"
)

type Params struct {
	fx.In
	Config  Config
	Options []Option `group:"http_server_options"`
	Guard   Guard    `optional:"true"`
	Logger  *zap.Logger
}

// Guard protects every route. Its middleware runs before any option is applied
// and its own routes (login and friends) are registered whatever
// http_server.options lists, so a custom options list cannot lock users out.
type Guard interface {
	Middleware() gin.HandlerFunc
	Register(engine *gin.Engine) error
}

type Result struct {
	fx.Out
	Worker worker.Worker `group:"workers"`
}

func New(p Params) Result {
	var s *http.Server

	return Result{
		Worker: worker.NewWorker(
			"http_server",
			fx.Hook{
				OnStart: func(context.Context) error {
					gin.SetMode(p.Config.GinMode)
					g := gin.New()
					// Without this gin believes X-Forwarded-For from any client,
					// so c.ClientIP() could be spoofed.
					if tpErr := g.SetTrustedProxies(trustedProxies(p.Config.TrustedProxies)); tpErr != nil {
						return fmt.Errorf("http_server.trusted_proxies: %w", tpErr)
					}
					g.Use(ginzap.Ginzap(p.Logger.Named("gin"), time.RFC3339, true), gin.Recovery())
					if p.Guard != nil {
						g.Use(p.Guard.Middleware())
						if guardErr := p.Guard.Register(g); guardErr != nil {
							return guardErr
						}
					}
					options, optionsErr := resolveOptions(p.Config.Options, p.Options)
					if optionsErr != nil {
						return optionsErr
					}
					for _, o := range options {
						if buildErr := o.Apply(g); buildErr != nil {
							return buildErr
						}
					}
					s = &http.Server{
						Addr:    p.Config.LocalAddress,
						Handler: g.Handler(),
					}
					ln, listenErr := net.Listen("tcp", s.Addr)
					if listenErr != nil {
						return listenErr
					}
					go (func() {
						serveErr := s.Serve(ln)
						if !errors.Is(serveErr, http.ErrServerClosed) {
							p.Logger.Fatal("http server terminated unexpectedly", zap.Error(serveErr))
						}
					})()
					return nil
				},
				OnStop: func(ctx context.Context) error {
					if s == nil {
						return nil
					}
					return s.Shutdown(ctx)
				},
			},
		),
	}
}

func resolveOptions(param []string, options []Option) ([]Option, error) {
	paramMap := make(map[string]struct{})
	for _, p := range param {
		paramMap[p] = struct{}{}
	}

	enabledOptions := make([]Option, 0, len(options))

	foundMap := make(map[string]struct{}, len(options))
	for _, o := range options {
		if _, ok := foundMap[o.Key()]; ok {
			return nil, fmt.Errorf("duplicate http server option: '%s'", o.Key())
		}

		foundMap[o.Key()] = struct{}{}

		enabled := false
		if _, ok := paramMap[o.Key()]; ok {
			enabled = true
		} else if _, ok := paramMap["*"]; ok && !isOptIn(o) {
			enabled = true
		}

		if enabled {
			enabledOptions = append(enabledOptions, o)
		}
	}

	for p := range paramMap {
		if _, ok := foundMap[p]; !ok && p != "*" {
			return nil, fmt.Errorf("unknown http server option: '%s'", p)
		}
	}

	sort.Slice(enabledOptions, func(i, j int) bool {
		return enabledOptions[i].Key() < enabledOptions[j].Key()
	})

	return enabledOptions, nil
}

type Option interface {
	Key() string
	Apply(engine *gin.Engine) error
}

// OptInOption is implemented by options that "*" does not enable; they must be
// listed by key in http_server.options.
type OptInOption interface {
	OptIn() bool
}

func isOptIn(o Option) bool {
	oi, ok := o.(OptInOption)
	return ok && oi.OptIn()
}

func trustedProxies(list []string) []string {
	if len(list) == 0 {
		return nil
	}

	return list
}
