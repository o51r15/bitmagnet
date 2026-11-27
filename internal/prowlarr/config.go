package prowlarr

import (
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

// Config holds the Prowlarr integration settings.
// URL and APIKey must both be set to enable the integration.
// Indexers lists per-indexer crawl settings; only explicitly listed and
// enabled indexers are crawled.
type Config struct {
	URL                   string          `yaml:"url"`
	APIKey                string          `yaml:"api_key"`
	Indexers              []IndexerConfig `yaml:"indexers"`
	SeedRefreshEnabled    bool            `yaml:"seed_refresh_enabled"`
	SeedRefreshMaxAgeDays int             `yaml:"seed_refresh_max_age_days"`
	// SelfURL is this bitmagnet's address as Prowlarr sees it (e.g.
	// "http://192.168.1.10:3333"). Optional: Prowlarr indexers pointing back
	// at bitmagnet are also recognised by definition and Torznab caps.
	SelfURL string `yaml:"self_url"`
}

// IndexerConfig defines crawl settings for one Prowlarr indexer.
// Interval controls how often the indexer is crawled; 0 uses defaultCrawlInterval (1h).
type IndexerConfig struct {
	ID         int           `yaml:"id"`
	Enabled    bool          `yaml:"enabled"`
	Interval   time.Duration `yaml:"interval"`   // 0 = default (1h)
	Categories []int         `yaml:"categories"` // Newznab IDs; empty = all
}

// NewDefaultConfig returns an empty config (integration disabled until configured).
func NewDefaultConfig() Config {
	return Config{
		SeedRefreshEnabled:    true,
		SeedRefreshMaxAgeDays: 30,
	}
}

// newznabCategoryMap maps top-level Newznab category IDs to model.ContentType.
// Subcategories (e.g. 2040) resolve by rounding down to the parent (2000).
var newznabCategoryMap = map[int]model.ContentType{
	1000: model.ContentTypeSoftware, // Console
	2000: model.ContentTypeMovie,
	3000: model.ContentTypeMusic,
	4000: model.ContentTypeSoftware, // PC/Software
	5000: model.ContentTypeTvShow,
	6000: model.ContentTypeXxx,
	7000: model.ContentTypeEbook,
	// 8000 Other — no content type hint
}

// contentTypeForCategories returns the first matching ContentType from a
// Newznab category list, or an invalid NullContentType if no match is found.
func contentTypeForCategories(cats []Category) model.NullContentType {
	for _, cat := range cats {
		topLevel := (cat.ID / 1000) * 1000
		if ct, ok := newznabCategoryMap[topLevel]; ok {
			return model.NullContentType{Valid: true, ContentType: ct}
		}
	}
	return model.NullContentType{}
}
