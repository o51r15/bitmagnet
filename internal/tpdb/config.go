package tpdb

import "time"

type Config struct {
	Enabled        bool   `desc:"Add adult-content metadata from ThePornDB (needs an API key)" ui:"extras"`
	APIKey         string `desc:"ThePornDB API key" secret:"true" ui:"extras"`
	BaseURL        string
	RateLimit      time.Duration
	RateLimitBurst int
}

func NewDefaultConfig() Config {
	return Config{
		Enabled:        false,
		BaseURL:        "https://api.theporndb.net",
		RateLimit:      time.Second, // 1 req/sec conservative default (API allows 2/sec)
		RateLimitBurst: 1,
	}
}
