package workercmd

import (
	"fmt"
	"strings"

	"github.com/bitmagnet-io/bitmagnet/internal/worker"
	"github.com/urfave/cli/v2"
	"go.uber.org/fx"
	"go.uber.org/zap"
)

type Params struct {
	fx.In
	Workers worker.Registry
	Config  worker.Config
	Logger  *zap.SugaredLogger
}

// splitKnown keeps configured worker keys that exist (deduplicated, in order)
// and returns the rest separately, so a stale or misspelled key in config
// cannot stop the app from starting.
func splitKnown(configured []string, workers []worker.Worker) (known, unknown []string) {
	exists := make(map[string]bool, len(workers))
	for _, w := range workers {
		exists[w.Key()] = true
	}

	seen := make(map[string]bool)

	for _, raw := range configured {
		k := strings.TrimSpace(raw)
		if k == "" || seen[k] {
			continue
		}

		seen[k] = true

		if exists[k] {
			known = append(known, k)
		} else {
			unknown = append(unknown, k)
		}
	}

	return known, unknown
}

type Result struct {
	fx.Out
	Command *cli.Command `group:"commands"`
}

func New(p Params) (Result, error) {
	cmd := &cli.Command{
		Name: "worker",
		Subcommands: []*cli.Command{
			{
				Name: "run",
				Flags: []cli.Flag{
					&cli.BoolFlag{
						Name:  "all",
						Value: false,
					},
					&cli.StringSliceFlag{
						Name: "keys",
					},
				},
				Action: func(ctx *cli.Context) error {
					switch {
					case ctx.Bool("all"):
						p.Workers.EnableAll()
						all := make([]string, 0, len(p.Workers.Workers()))
						for _, w := range p.Workers.Workers() {
							all = append(all, w.Key())
						}
						worker.SetCommandLine(all)
					case len(ctx.StringSlice("keys")) > 0:
						// Explicit keys are strict: a typo on the command line should fail loudly.
						if err := p.Workers.Enable(ctx.StringSlice("keys")...); err != nil {
							return err
						}
						worker.SetCommandLine(ctx.StringSlice("keys"))
					default:
						known, unknown := splitKnown(p.Config.Enabled, p.Workers.Workers())
						for _, k := range unknown {
							p.Logger.Warnw("ignoring unknown worker in workers.enabled", "worker", k)
						}
						p.Logger.Infow("starting workers from workers.enabled", "workers", known)
						if err := p.Workers.Enable(known...); err != nil {
							return err
						}
					}
					if err := p.Workers.Start(ctx.Context); err != nil {
						return err
					}
					<-ctx.Done()
					return nil
				},
				After: func(ctx *cli.Context) error {
					return p.Workers.Stop(ctx.Context)
				},
			},
			{
				Name: "list",
				Action: func(ctx *cli.Context) error {
					for _, w := range p.Workers.Workers() {
						_, _ = fmt.Fprintln(ctx.App.Writer, w.Key())
					}
					return nil
				},
			},
		},
	}

	return Result{Command: cmd}, nil
}
