package logging

import (
	"context"
	"os"

	"go.uber.org/fx"
	"go.uber.org/zap"
	"go.uber.org/zap/zapcore"
)

type Params struct {
	fx.In
	Config Config
}

type Result struct {
	fx.Out
	Logger  *zap.Logger
	Sugar   *zap.SugaredLogger
	AppHook fx.Hook `group:"app_hooks"`
	// Level is the console level; changing it takes effect immediately.
	Level zap.AtomicLevel
	// Ring holds the most recent entries for the System page.
	Ring *Ring
}

func New(params Params) Result {
	var appHook fx.Hook

	var encoder zapcore.Encoder
	if params.Config.JSON {
		encoder = zapcore.NewJSONEncoder(jsonEncoderConfig)
	} else {
		encoder = zapcore.NewConsoleEncoder(consoleEncoderConfig)
	}

	writeSyncer := zapcore.AddSync(os.Stdout)

	opts := []zap.Option{
		zap.AddStacktrace(zapcore.ErrorLevel),
		zap.AddCaller(),
	}
	if params.Config.Development {
		opts = append(opts, zap.Development())
	}

	level := zap.NewAtomicLevelAt(levelToZapLevel(params.Config.Level))
	ring := NewRing(RingSize)

	cores := []zapcore.Core{
		zapcore.NewCore(encoder, writeSyncer, level),
		// The System page shows what the console shows, at the same level.
		newRingCore(ring, level),
	}

	if params.Config.FileRotator.Enabled {
		fWriteSyncer := newFileRotator(params.Config.FileRotator)
		cores = append(cores, zapcore.NewCore(
			zapcore.NewJSONEncoder(jsonEncoderConfig),
			fWriteSyncer,
			levelToZapLevel(params.Config.FileRotator.Level),
		))
		appHook = fx.Hook{
			OnStop: func(context.Context) error {
				return fWriteSyncer.Close()
			},
		}
	}

	// Credentials in feed URLs never reach any log output.
	l := zap.New(newRedactCore(zapcore.NewTee(cores...)), opts...)

	return Result{
		Logger:  l,
		Sugar:   l.Sugar(),
		AppHook: appHook,
		Level:   level,
		Ring:    ring,
	}
}

// SetLevel changes the console level, e.g. after the setting is saved.
func SetLevel(level zap.AtomicLevel, name string) {
	level.SetLevel(levelToZapLevel(name))
}
