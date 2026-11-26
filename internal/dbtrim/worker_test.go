package dbtrim

import (
	"context"
	"encoding/hex"
	"fmt"
	"sort"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"go.uber.org/zap"
	"gorm.io/gorm"
)

// link is one torrents_torrent_sources row to seed.
type link struct {
	source  string
	ageDays int
	seeders *int
}

func seeds(n int) *int { return &n }

// fixture maps a torrent label to its source links. Labels become the torrent
// name; the info hash is derived from the label so it is stable per test.
type fixture map[string][]link

func hashFor(label string) string {
	h := make([]byte, 20)
	copy(h, fmt.Sprintf("%-20s", label))

	return hex.EncodeToString(h)
}

func seed(t *testing.T, db *gorm.DB, f fixture) {
	t.Helper()

	now := time.Now()
	sources := map[string]bool{}

	for _, links := range f {
		for _, l := range links {
			sources[l.source] = true
		}
	}

	for s := range sources {
		mustExec(t, db, `INSERT INTO torrent_sources (key, name, created_at, updated_at) VALUES (?, ?, now(), now()) ON CONFLICT (key) DO NOTHING`, s, s)
	}

	for label, links := range f {
		mustExec(t, db, `INSERT INTO torrents (info_hash, name, size, private, created_at, updated_at)
			VALUES (decode(?, 'hex'), ?, 1, false, now(), now())`, hashFor(label), label)

		for _, l := range links {
			created := now.AddDate(0, 0, -l.ageDays)
			mustExec(t, db, `INSERT INTO torrents_torrent_sources (source, info_hash, seeders, created_at, updated_at)
				VALUES (?, decode(?, 'hex'), ?, ?, ?)`, l.source, hashFor(label), l.seeders, created, created)
		}
	}
}

func mustExec(t *testing.T, db *gorm.DB, sql string, args ...interface{}) {
	t.Helper()

	if err := db.Exec(sql, args...).Error; err != nil {
		t.Fatalf("exec %q: %v", sql, err)
	}
}

// state returns "label:source" for every remaining link, and the remaining torrent labels.
func state(t *testing.T, db *gorm.DB) (links []string, torrents []string) {
	t.Helper()

	rows, err := db.Raw(`SELECT t.name, s.source FROM torrents_torrent_sources s
		JOIN torrents t ON t.info_hash = s.info_hash`).Rows()
	if err != nil {
		t.Fatal(err)
	}

	for rows.Next() {
		var name, source string
		if err := rows.Scan(&name, &source); err != nil {
			t.Fatal(err)
		}

		links = append(links, name+":"+source)
	}

	_ = rows.Close()

	if err := db.Raw(`SELECT name FROM torrents`).Pluck("name", &torrents).Error; err != nil {
		t.Fatal(err)
	}

	sort.Strings(links)
	sort.Strings(torrents)

	return links, torrents
}

func run(t *testing.T, db *gorm.DB, cfg Config) {
	t.Helper()

	w := &trimWorker{
		config:  cfg,
		db:      lazy.New(func() (*gorm.DB, error) { return db, nil }),
		logger:  zap.NewNop().Sugar(),
		stopped: make(chan struct{}),
	}
	w.runTrim(context.Background())
}

func standardFixture() fixture {
	return fixture{
		"A-old-dead":       {{"dht", 60, seeds(0)}},
		"B-old-seeded":     {{"dht", 60, seeds(5)}},
		"C-young-dead":     {{"dht", 5, seeds(0)}},
		"D-old-noseeddata": {{"dht", 60, nil}},
		"E-prowlarr-too":   {{"dht", 60, seeds(0)}, {"prowlarr-20", 60, seeds(0)}},
		"F-import-too":     {{"dht", 60, seeds(0)}, {"import-x", 60, seeds(0)}},
		"G-rss-old":        {{"rss-feed", 60, seeds(9)}},
	}
}

func baseConfig() Config {
	return Config{
		Enabled:                true,
		ProtectProwlarrSources: true,
		ProtectImportedSources: true,
		Sources: []SourceTrimConfig{
			{Source: "dht", MaxAgeDays: 30, MinSeeds: 1, IgnoreNoSeedData: true},
			{Source: "default", MaxAgeDays: -1, MinSeeds: -1, IgnoreNoSeedData: true},
		},
	}
}

func assertState(t *testing.T, db *gorm.DB, wantLinks, wantTorrents []string) {
	t.Helper()

	links, torrents := state(t, db)
	sort.Strings(wantLinks)
	sort.Strings(wantTorrents)

	if fmt.Sprint(links) != fmt.Sprint(wantLinks) {
		t.Errorf("links:\n got  %v\n want %v", links, wantLinks)
	}

	if fmt.Sprint(torrents) != fmt.Sprint(wantTorrents) {
		t.Errorf("torrents:\n got  %v\n want %v", torrents, wantTorrents)
	}
}

var allLinks = []string{
	"A-old-dead:dht", "B-old-seeded:dht", "C-young-dead:dht", "D-old-noseeddata:dht",
	"E-prowlarr-too:dht", "E-prowlarr-too:prowlarr-20", "F-import-too:dht", "F-import-too:import-x",
	"G-rss-old:rss-feed",
}

var allTorrents = []string{"A-old-dead", "B-old-seeded", "C-young-dead", "D-old-noseeddata",
	"E-prowlarr-too", "F-import-too", "G-rss-old"}

func without(list []string, drop ...string) []string {
	out := make([]string, 0, len(list))

outer:
	for _, v := range list {
		for _, d := range drop {
			if v == d {
				continue outer
			}
		}

		out = append(out, v)
	}

	return out
}

func TestTrimRemovesOnlyOldAndUnderSeededUnprotectedLinks(t *testing.T) {
	db := pgtest.New(t).Gorm
	seed(t, db, standardFixture())

	run(t, db, baseConfig())

	// Only A matches age AND seeds, has seed data and is unprotected; its
	// torrent is reaped once its last link is gone.
	assertState(t, db, without(allLinks, "A-old-dead:dht"), without(allTorrents, "A-old-dead"))
}

func TestTrimDryRunDeletesNothing(t *testing.T) {
	db := pgtest.New(t).Gorm
	seed(t, db, standardFixture())

	cfg := baseConfig()
	cfg.DryRun = true
	run(t, db, cfg)

	assertState(t, db, allLinks, allTorrents)
}

func TestTrimWithoutProtectionKeepsTorrentReachableFromOtherSource(t *testing.T) {
	db := pgtest.New(t).Gorm
	seed(t, db, standardFixture())

	cfg := baseConfig()
	cfg.ProtectProwlarrSources = false
	cfg.ProtectImportedSources = false
	run(t, db, cfg)

	// The dht links of E and F go, but E and F survive through their other link.
	assertState(t, db,
		without(allLinks, "A-old-dead:dht", "E-prowlarr-too:dht", "F-import-too:dht"),
		without(allTorrents, "A-old-dead"))
}

func TestTrimNullSeedsCountWhenNotIgnored(t *testing.T) {
	db := pgtest.New(t).Gorm
	seed(t, db, standardFixture())

	cfg := baseConfig()
	cfg.Sources[0].IgnoreNoSeedData = false
	run(t, db, cfg)

	assertState(t, db,
		without(allLinks, "A-old-dead:dht", "D-old-noseeddata:dht"),
		without(allTorrents, "A-old-dead", "D-old-noseeddata"))
}

func TestTrimDefaultRuleAppliesToUnlistedSources(t *testing.T) {
	db := pgtest.New(t).Gorm
	seed(t, db, standardFixture())

	cfg := baseConfig()
	cfg.Sources[1] = SourceTrimConfig{Source: "default", MaxAgeDays: 30, MinSeeds: -1}
	run(t, db, cfg)

	// The default rule (age only) now also applies to rss-feed, prowlarr-20 and
	// import-x. Protection still shields E and F entirely, so of the
	// default-ruled sources only G's rss link goes.
	assertState(t, db,
		without(allLinks, "A-old-dead:dht", "G-rss-old:rss-feed"),
		without(allTorrents, "A-old-dead", "G-rss-old"))
}
