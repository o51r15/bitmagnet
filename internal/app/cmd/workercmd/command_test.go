package workercmd

import (
	"reflect"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/worker"
	"go.uber.org/fx"
)

func TestSplitKnown(t *testing.T) {
	workers := []worker.Worker{
		worker.NewWorker("http_server", fx.Hook{}),
		worker.NewWorker("queue_server", fx.Hook{}),
	}

	known, unknown := splitKnown(
		[]string{"http_server", " queue_server ", "", "http_server", "old_worker"},
		workers,
	)

	if want := []string{"http_server", "queue_server"}; !reflect.DeepEqual(known, want) {
		t.Errorf("known = %v, want %v", known, want)
	}

	if want := []string{"old_worker"}; !reflect.DeepEqual(unknown, want) {
		t.Errorf("unknown = %v, want %v", unknown, want)
	}
}

func TestDefaultEnabledIsACopy(t *testing.T) {
	a := worker.NewDefaultConfig()
	a.Enabled[0] = "mutated"

	if worker.NewDefaultConfig().Enabled[0] == "mutated" {
		t.Fatal("NewDefaultConfig must not share its slice with DefaultEnabled")
	}
}
