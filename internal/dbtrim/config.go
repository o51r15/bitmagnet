package dbtrim

// Config holds the DB trim settings.
// Trim is disabled by default; users must explicitly enable it and configure
// per-source rules to start purging data.
type Config struct {
	// Enabled is the master switch for the trim worker.
	Enabled bool `yaml:"enabled" desc:"Periodically remove old, poorly seeded torrents according to the rules below" reload:"live"`
	// DryRun when true logs what would be removed without actually deleting.
	DryRun bool `yaml:"dry_run" desc:"Only log what would be removed; delete nothing" reload:"live"`
	// ProtectProwlarrSources when true prevents trimming any torrent that also
	// exists in a Prowlarr source, regardless of other sources' trim rules.
	ProtectProwlarrSources bool `yaml:"protect_prowlarr_sources" desc:"Never remove torrents that came from Prowlarr" reload:"live"`
	// ProtectImportedSources when true prevents trimming any torrent that also
	// exists in an imported source (source key starts with "import-").
	ProtectImportedSources bool `yaml:"protect_imported_sources" desc:"Never remove torrents that came from imports" reload:"live"`
	// Sources lists per-source trim rules. The special source name "default"
	// applies to any source not explicitly listed.
	Sources []SourceTrimConfig `yaml:"sources" desc:"Trim rules per source" ui:"custom" reload:"live"`
	// LiveAfter (RFC 3339) makes every run before that moment a dry run. The
	// setup wizard sets it 24 hours ahead so the first trim only logs; a
	// timestamp survives restarts where a timer would not.
	LiveAfter string `yaml:"live_after" desc:"Trim runs before this time only log what they would remove" ui:"hidden" reload:"live"`
}

// SourceTrimConfig defines trim thresholds for a single source.
// All thresholds default to -1 (disabled). Both MaxAgeDays and MinSeeds must
// be satisfied for a torrent to be trimmed (AND logic).
type SourceTrimConfig struct {
	// Source is the source key (e.g. "dht", "prowlarr-20", "default").
	Source string `yaml:"source"`
	// MaxAgeDays trims torrents older than this many days. -1 = disabled.
	MaxAgeDays int `yaml:"max_age_days"`
	// MinSeeds trims torrents with fewer seeders than this value. -1 = disabled.
	MinSeeds int `yaml:"min_seeds"`
	// IgnoreNoSeedData when true exempts torrents that have no seed data at all
	// from seed-based trim. Prevents purging entries that simply lack seed counts.
	IgnoreNoSeedData bool `yaml:"ignore_no_seed_data"`
}

// NewDefaultConfig returns a config with trim disabled and safe defaults.
func NewDefaultConfig() Config {
	return Config{
		Enabled:                false,
		DryRun:                 false,
		ProtectProwlarrSources: true,
		ProtectImportedSources: true,
		Sources: []SourceTrimConfig{
			{
				Source:           "default",
				MaxAgeDays:       -1,
				MinSeeds:         -1,
				IgnoreNoSeedData: true,
			},
		},
	}
}
