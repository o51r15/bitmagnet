package tmdb

import "time"

type Config struct {
	Enabled        bool `desc:"Match movies and TV shows against The Movie Database"`
	BaseURL        string
	APIKey         string `desc:"Your own free TMDB key gives faster, more reliable matching than the shared default" secret:"true"`
	RateLimit      time.Duration
	RateLimitBurst int
}

func NewDefaultConfig() Config {
	return Config{
		Enabled:        true,
		BaseURL:        "https://api.themoviedb.org/3",
		APIKey:         defaultTmdbAPIKey,
		RateLimit:      defaultRateLimit,
		RateLimitBurst: defaultRateLimitBurst,
	}
}

const (
	defaultTmdbAPIKey     = "9c6689fa83ae6814fbfb200d70bba3a8"
	defaultRateLimit      = time.Second / 20
	defaultRateLimitBurst = 5
)
