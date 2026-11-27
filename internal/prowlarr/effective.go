package prowlarr

import (
	"context"
	"time"
)

// Origin says where the Prowlarr connection comes from.
type Origin string

const (
	OriginEnv  Origin = "env"  // PROWLARR_URL + PROWLARR_API_KEY: read-only in the UI
	OriginDB   Origin = "db"   // saved from the UI
	OriginYAML Origin = "yaml" // config.yml only, not yet imported
	OriginNone Origin = "none" // not configured
)

// CrawlSpec is one indexer the crawler should run.
type CrawlSpec struct {
	ID         int
	Name       string
	Interval   time.Duration
	Categories []int
}

// Effective is the Prowlarr configuration the crawler acts on right now.
type Effective struct {
	Origin     Origin
	Connection Connection
	// SelectionFromDB is false while an unimported config.yml list drives crawling.
	SelectionFromDB bool
	Crawl           []CrawlSpec
}

// resolveEffective decides where the connection and indexer selection come
// from. Connection: env > database > config.yml. Selection: the database once
// it has been saved or imported from the UI, otherwise the config.yml list, so
// existing installs keep crawling unchanged until the user acts.
func resolveEffective(ctx context.Context, store Store, cfg Config, connFromEnv bool) (Effective, error) {
	var eff Effective

	dbConn, hasDB, err := store.Connection(ctx)
	if err != nil {
		return eff, err
	}

	switch {
	case connFromEnv && cfg.URL != "" && cfg.APIKey != "":
		eff.Origin, eff.Connection = OriginEnv, Connection{URL: cfg.URL, APIKey: cfg.APIKey}
	case hasDB && dbConn.URL != "":
		eff.Origin, eff.Connection = OriginDB, dbConn
	case cfg.URL != "" && cfg.APIKey != "":
		eff.Origin, eff.Connection = OriginYAML, Connection{URL: cfg.URL, APIKey: cfg.APIKey}
	default:
		eff.Origin = OriginNone
		return eff, nil
	}

	managed, err := store.SelectionManaged(ctx)
	if err != nil {
		return eff, err
	}

	if managed || eff.Origin == OriginDB {
		eff.SelectionFromDB = true

		states, err := store.Indexers(ctx)
		if err != nil {
			return eff, err
		}

		for _, s := range states {
			if s.Enabled && s.CompatStatus.Selectable() {
				eff.Crawl = append(eff.Crawl, CrawlSpec{ID: s.ID, Name: s.Name, Interval: clampInterval(s.Interval), Categories: s.Categories})
			}
		}

		return eff, nil
	}

	for _, ic := range cfg.Indexers {
		if ic.Enabled {
			eff.Crawl = append(eff.Crawl, CrawlSpec{ID: ic.ID, Interval: clampInterval(ic.Interval), Categories: ic.Categories})
		}
	}

	return eff, nil
}

const (
	minInterval = 15 * time.Minute
	maxInterval = 24 * time.Hour
)

// clampInterval keeps crawl intervals between 15 minutes and 24 hours; 0 means the 1 h default.
func clampInterval(d time.Duration) time.Duration {
	switch {
	case d <= 0:
		return defaultCrawlInterval
	case d < minInterval:
		return minInterval
	case d > maxInterval:
		return maxInterval
	default:
		return d
	}
}
