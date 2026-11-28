package main

import (
	"os"

	"github.com/bitmagnet-io/bitmagnet/internal/app"
	"github.com/bitmagnet-io/bitmagnet/internal/app/nodeapp"
	_ "github.com/joho/godotenv/autoload"
)

func main() {
	// A DHT node runs its own small app: no database, no web UI.
	if nodeapp.IsNodeCommand(os.Args) {
		nodeapp.Main()
		return
	}

	app.New().Run()
}
