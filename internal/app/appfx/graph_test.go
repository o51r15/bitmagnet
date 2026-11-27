package appfx

import (
	"testing"

	"go.uber.org/fx"
)

// The whole dependency graph must build: cycles (e.g. an HTTP route needing
// the worker registry, which contains the HTTP server) only show up when every
// module is assembled, never in package tests.
func TestAppGraphIsValid(t *testing.T) {
	t.Setenv("POSTGRES_HOST", "127.0.0.1")
	t.Setenv("POSTGRES_PORT", "1") // settings loader: unreachable, CLI mode continues

	if err := fx.ValidateApp(New(), fx.NopLogger); err != nil {
		t.Fatal(err)
	}
}
