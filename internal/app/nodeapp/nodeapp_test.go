package nodeapp

import (
	"testing"

	"go.uber.org/fx"
)

// The node graph must build without any database module: if something in it
// starts needing Postgres, this fails.
func TestNodeGraphIsValid(t *testing.T) {
	env := Env{MainURL: "http://127.0.0.1:1", Token: "bmn_test", Buffer: 10}

	if err := fx.ValidateApp(options(env), fx.NopLogger); err != nil {
		t.Fatal(err)
	}
}

func TestIsNodeCommand(t *testing.T) {
	if !IsNodeCommand([]string{"bitmagnet", "dht-node"}) {
		t.Fatal("dht-node not recognised")
	}

	if IsNodeCommand([]string{"bitmagnet", "worker", "run"}) || IsNodeCommand([]string{"bitmagnet"}) {
		t.Fatal("other commands taken for node mode")
	}
}
