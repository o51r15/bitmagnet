// Package nodeapp is `bitmagnet dht-node`: a DHT crawler with no database.
// It asks the main install what to fetch and sends what it finds back; the
// main does all the writing. Set MAIN_URL and NODE_TOKEN (from Settings ›
// Network › DHT nodes on the main).
//
// The node follows the main's settings. When the main pauses it or changes
// its crawl speed, the node sends what it has buffered and exits, and the
// container's restart policy starts it again with the new settings.
package nodeapp

import (
	"context"
	"os"
	"strconv"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/app/cli/hooks"
	"github.com/bitmagnet-io/bitmagnet/internal/config/configfx"
	"github.com/bitmagnet-io/bitmagnet/internal/dhtcrawler"
	"github.com/bitmagnet-io/bitmagnet/internal/dhtnodes"
	"github.com/bitmagnet-io/bitmagnet/internal/logging"
	"github.com/bitmagnet-io/bitmagnet/internal/logging/loggingfx"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol/dht/dhtfx"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol/dht/ktable"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol/metainfo/metainfofx"
	"github.com/bitmagnet-io/bitmagnet/internal/validation/validationfx"
	"github.com/bitmagnet-io/bitmagnet/internal/version"
	"github.com/bitmagnet-io/bitmagnet/internal/worker"
	"github.com/bitmagnet-io/bitmagnet/internal/worker/workerfx"
	"go.uber.org/fx"
	"go.uber.org/zap"
)

// Command is the command-line word that starts node mode.
const Command = "dht-node"

// IsNodeCommand reports whether the arguments ask for node mode.
func IsNodeCommand(args []string) bool {
	return len(args) > 1 && args[1] == Command
}

// Env holds the node's own settings.
type Env struct {
	MainURL string
	Token   string
	Buffer  int
}

func ReadEnv() Env {
	e := Env{MainURL: os.Getenv("MAIN_URL"), Token: os.Getenv("NODE_TOKEN"), Buffer: dhtnodes.DefaultBuffer}
	if n, err := strconv.Atoi(os.Getenv("NODE_BUFFER")); err == nil && n > 0 {
		e.Buffer = n
	}

	return e
}

func Version() string {
	switch {
	case version.GitTag != "":
		return version.GitTag
	case version.Revision != "":
		return version.Revision
	default:
		return "dev"
	}
}

// New builds the node app.
func New(env Env) *fx.App {
	return fx.New(options(env), loggingfx.WithLogger())
}

func options(env Env) fx.Option {
	return fx.Options(
		configfx.New(),
		validationfx.New(),
		loggingfx.New(),
		dhtfx.New(),
		metainfofx.New(),
		workerfx.New(),
		configfx.NewConfigModule[dhtcrawler.Config]("dht_crawler", dhtcrawler.NewDefaultConfig()),
		fx.Supply(env),
		fx.Provide(
			hooks.New,
			newClient,
			newRemoteStore,
			hello,
			dhtcrawler.NewDiscoveredNodes,
			dhtcrawler.New,
		),
		fx.Decorate(func(c logging.Config) logging.Config {
			if os.Getenv("LOG_LEVEL") == "" {
				c.Level = "info"
			}

			return c
		}),
		// The main decides the crawl speed and what to keep.
		fx.Decorate(func(cfg dhtcrawler.Config, h dhtnodes.HelloResponse) dhtcrawler.Config {
			cfg.ScalingFactor = h.Settings.ScalingFactor
			cfg.SaveFilesThreshold = h.Settings.SaveFilesThreshold
			cfg.SavePieces = h.Settings.SavePieces

			return cfg
		}),
		fx.Invoke(run),
	)
}

func newClient(env Env) (*dhtnodes.Client, error) {
	return dhtnodes.NewClient(env.MainURL, env.Token)
}

func newRemoteStore(c *dhtnodes.Client, env Env, logger *zap.SugaredLogger) (*dhtnodes.RemoteStore, dhtcrawler.Store) {
	s := dhtnodes.NewRemoteStore(c, env.Buffer, logger)
	return s, s
}

// hello reaches the main before anything else starts, retrying with backoff
// up to five minutes. A refused token or a version mismatch stops the node.
func hello(c *dhtnodes.Client, env Env, logger *zap.SugaredLogger) (dhtnodes.HelloResponse, error) {
	log := logger.Named("dht_node")
	backoff := time.Second

	for {
		ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
		h, err := c.Hello(ctx, Version())

		cancel()

		if err == nil {
			log.Infow("connected to the main", "main", env.MainURL, "node", h.Name,
				"crawl_speed", h.Settings.ScalingFactor, "paused", h.Settings.Paused)

			return h, nil
		}

		if dhtnodes.IsFatal(err) {
			// Wait before exiting so a removed node does not restart in a
			// tight loop against the main.
			log.Errorw("the main refused this node; check NODE_TOKEN and that both run the same version",
				"main", env.MainURL, "error", err, "exit_in", fatalDelay)
			time.Sleep(fatalDelay)

			return h, err
		}

		log.Warnw("cannot reach the main yet", "main", env.MainURL, "retry_in", backoff, "error", err)
		time.Sleep(backoff)

		backoff = min(2*backoff, dhtnodes.MaxBackoff)
	}
}

type runParams struct {
	fx.In
	Lifecycle  fx.Lifecycle
	Shutdowner fx.Shutdowner
	Hello      dhtnodes.HelloResponse
	Client     *dhtnodes.Client
	Store      *dhtnodes.RemoteStore
	Workers    worker.Registry
	KTable     ktable.Table
	Logger     *zap.SugaredLogger
	Hooks      hooks.AttachedHooks
}

// fatalDelay is how long a refused node waits before exiting.
const fatalDelay = time.Minute

// drainTimeout bounds how long a stopping node keeps sending its buffer.
const drainTimeout = 30 * time.Second

func run(p runParams) {
	log := p.Logger.Named("dht_node")
	ctx, cancel := context.WithCancel(context.Background())
	started := time.Now()
	crawling := !p.Hello.Settings.Paused

	stop := func(code int, msg string, kv ...any) {
		if code != 0 {
			log.Errorw(msg, kv...)
		} else {
			log.Infow(msg, kv...)
		}
		cancel()

		_ = p.Shutdowner.Shutdown(fx.ExitCode(code))
	}

	p.Lifecycle.Append(fx.Hook{
		OnStart: func(context.Context) error {
			if crawling {
				if err := p.Workers.Enable("dht_crawler"); err != nil {
					return err
				}

				if err := p.Workers.Start(ctx); err != nil {
					return err
				}

				log.Infow("crawling", "crawl_speed", p.Hello.Settings.ScalingFactor, "buffer", p.Store.Stats(dhtnodes.Stats{}).BufferCapacity)
			} else {
				log.Infow("paused on the main; waiting")
			}

			go p.Store.RunSender(ctx)

			go func() {
				select {
				case <-ctx.Done():
				case err := <-p.Store.Fatal():
					stop(1, "the main refused this node; stopping", "error", err)
				}
			}()

			go heartbeat(ctx, p, log, started, crawling, stop)

			return nil
		},
		OnStop: func(stopCtx context.Context) error {
			cancel()

			if crawling {
				_ = p.Workers.Stop(stopCtx)
			}

			dctx, dcancel := context.WithTimeout(context.Background(), drainTimeout)
			defer dcancel()

			if err := p.Store.Drain(dctx); err != nil {
				left := p.Store.Stats(dhtnodes.Stats{}).Buffered
				log.Warnw("could not send everything before stopping", "torrents_left", left, "error", err)
			}

			return nil
		},
	})
}

func heartbeat(
	ctx context.Context,
	p runParams,
	log *zap.SugaredLogger,
	started time.Time,
	crawling bool,
	stop func(int, string, ...any),
) {
	interval := time.Duration(max(p.Hello.Settings.HeartbeatSeconds, 5)) * time.Second
	want := p.Hello.Settings

	for {
		select {
		case <-ctx.Done():
			return
		case <-time.After(interval):
		}

		stats := p.Store.Stats(dhtnodes.Stats{
			UptimeSeconds: int64(time.Since(started).Seconds()),
			ScalingFactor: want.ScalingFactor,
			KTableNodes:   len(p.KTable.GetOldestNodes(time.Now(), 1_000_000)),
		})

		hctx, cancel := context.WithTimeout(ctx, 30*time.Second)
		got, err := p.Client.Heartbeat(hctx, Version(), stats)

		cancel()

		if err != nil {
			if dhtnodes.IsFatal(err) {
				stop(1, "the main refused this node; stopping", "error", err)
				return
			}

			if ctx.Err() == nil {
				log.Debugw("heartbeat failed", "error", err)
			}

			continue
		}

		p.Store.MarkUp()

		switch {
		case got.Paused && crawling:
			stop(0, "paused on the main; sending the buffer and stopping")
			return
		case !got.Paused && !crawling:
			stop(0, "resumed on the main; restarting to crawl")
			return
		case crawling && got.ScalingFactor != want.ScalingFactor:
			stop(0, "crawl speed changed on the main; restarting", "from", want.ScalingFactor, "to", got.ScalingFactor)
			return
		}
	}
}

// Main runs node mode and exits.
func Main() {
	env := ReadEnv()
	if env.MainURL == "" || env.Token == "" {
		_, _ = os.Stderr.WriteString("bitmagnet dht-node: set MAIN_URL (the main install, e.g. http://192.168.1.10:3333) " +
			"and NODE_TOKEN (from Settings › Network › DHT nodes on the main)\n")
		os.Exit(2)
	}

	New(env).Run()
}
