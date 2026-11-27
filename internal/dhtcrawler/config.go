package dhtcrawler

import (
	"time"
)

type Config struct {
	// ScalingFactor is a rough proxy for resource usage of the crawler; concurrency and buffer size of the various
	// pipeline channels are multiplied by this value. This fork defaults to 1 (upstream: 10): the DHT server has a
	// global UDP semaphore that bounds in-flight queries regardless of this value, so higher factors mostly add
	// memory and Postgres write pressure. Raise it only on hosts with spare RAM and disk I/O.
	ScalingFactor                uint `desc:"How hard the DHT crawler works; raise only on hosts with spare RAM and disk I/O"`
	BootstrapNodes               []string
	ReseedBootstrapNodesInterval time.Duration
	// SaveFilesThreshold specifies a maximum number of files in a torrent before file information is discarded.
	// Some torrents contain thousands of files which can severely impact performance and uses a lot of disk space.
	SaveFilesThreshold uint `desc:"Torrents with more files than this keep only their summary, saving disk space"`
	// SavePieces when true, torrent pieces will be persisted to the database.
	// The pieces take up quite a lot of space, and aren't currently very useful,
	// but they may be used by future features.
	SavePieces bool `desc:"Store torrent piece hashes (large, rarely useful)"`
	// RescrapeThreshold is the amount of time that must pass before a torrent is rescraped
	// to count seeders and leechers.
	RescrapeThreshold time.Duration `desc:"How old seeder and leecher counts may get before they are refreshed"`
	// MaxQueueDepth is the maximum number of pending+retry queue jobs before the crawler
	// stops adding new classification jobs. 0 disables the check. When the threshold is
	// reached, torrents are still written to the DB but skipped for classification until
	// the queue drains. Prevents unbounded queue_jobs table growth under TMDB rate limits.
	MaxQueueDepth uint `desc:"Stop queueing new torrents for classification above this many waiting jobs (0 = no limit)"`
	// SidecarEnabled indicates that the DHT crawler runs in a separate sidecar container
	// (e.g. behind gluetun VPN). When true, the dashboard health check probes the sidecar
	// URL instead of checking for a local dht_crawler worker.
	SidecarEnabled bool
	// SidecarURL is the base URL of the sidecar's HTTP server (e.g. "http://bitmagnet-dht:3333").
	// The health check does a GET to this URL to determine if the sidecar is reachable.
	SidecarURL string
}

func NewDefaultConfig() Config {
	return Config{
		ScalingFactor:                1,
		BootstrapNodes:               defaultBootstrapNodes,
		ReseedBootstrapNodesInterval: time.Minute,
		SaveFilesThreshold:           50,
		SavePieces:                   false,
		RescrapeThreshold:            time.Hour * 24 * 30,
		MaxQueueDepth:                50000,
	}
}

// defaultBootstrapNodes is the list of well-known DHT bootstrap nodes used to
// seed the routing table on startup. Updated to remove stale/unreliable nodes
// and add current alternatives. (PR #454)
//
// dht.anacrolix.link and router.silotis.us have been observed to produce
// frequent "failed to resolve" warnings and cause slow cold-start routing.
// The replacements below are actively maintained and more reliable.
var defaultBootstrapNodes = []string{
	"router.utorrent.com:6881",
	"router.bittorrent.com:6881",
	"dht.transmissionbt.com:6881",
	"dht.libtorrent.org:25401",
	"dht.aelitis.com:6881",
	// router.bittorrent.cloud removed — does not resolve through VPN/gluetun DNS
}
