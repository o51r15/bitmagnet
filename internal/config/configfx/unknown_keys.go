package configfx

import (
	"github.com/bitmagnet-io/bitmagnet/internal/config"
	"go.uber.org/fx"
	"go.uber.org/zap"
)

type warnUnknownKeysParams struct {
	fx.In
	Resolved config.ResolvedConfig
	Logger   *zap.SugaredLogger `optional:"true"`
}

// warnUnknownKeys logs one warning per config-file key that nothing reads.
// Unknown keys are not fatal: an old config must never stop the app starting.
func warnUnknownKeys(p warnUnknownKeysParams) {
	if p.Logger == nil {
		return
	}

	log := p.Logger.Named("config")

	for _, k := range p.Resolved.UnknownKeys {
		fields := []interface{}{"key", k.Path, "file", k.Source}
		if k.Suggestion != "" {
			fields = append(fields, "did_you_mean", k.Suggestion)
		}

		log.Warnw("unknown config key is ignored", fields...)
	}
}
