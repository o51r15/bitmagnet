package prowlarr

import (
	"context"
	"errors"
	"fmt"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

// Manager is what the Prowlarr page and REST API use.
type Manager interface {
	ConnectionInfo(ctx context.Context) (ConnectionInfo, error)
	TestConnection(ctx context.Context, url, apiKey string) TestResult
	SaveConnection(ctx context.Context, url, apiKey string) (TestResult, error)
	Indexers(ctx context.Context) ([]IndexerView, error)
	TestIndexers(ctx context.Context, ids []int) (int, error)
	SaveSelections(ctx context.Context, sel []IndexerSelection) error
	ImportYAML(ctx context.Context) (int, error)
	Register(ctx context.Context, req RegisterRequest) (RegisterResult, error)
	Registered(ctx context.Context) (bool, error)
}

var (
	ErrEnvLocked       = errors.New("the Prowlarr connection is set by environment variables and cannot be changed here")
	ErrNotConnected    = errors.New("prowlarr is not connected yet")
	ErrNotSelectable   = errors.New("indexer cannot be selected")
	ErrNothingToImport = errors.New("config.yml has no Prowlarr connection to import")
)

type ConnectionInfo struct {
	Origin           Origin `json:"origin"`
	URL              string `json:"url"`
	HasAPIKey        bool   `json:"hasApiKey"`
	SelectionFromDB  bool   `json:"selectionFromDb"`
	YAMLIndexerCount int    `json:"yamlIndexerCount,omitempty"`
	LastError        string `json:"lastError,omitempty"`
}

type TestResult struct {
	OK        bool   `json:"ok"`
	Version   string `json:"version,omitempty"`
	URL       string `json:"url,omitempty"` // canonical URL to save (URL base added if missing)
	Error     string `json:"error,omitempty"`
	ErrorCode string `json:"errorCode,omitempty"` // unreachable | unauthorized | not_prowlarr | invalid_url | error
}

type CategoryView struct {
	ID   int    `json:"id"`
	Name string `json:"name"`
}

type CompatView struct {
	Status   CompatStatus `json:"status"`
	Reason   string       `json:"reason,omitempty"`
	TestedAt *time.Time   `json:"testedAt,omitempty"`
}

type IndexerView struct {
	ID                 int            `json:"id"`
	Name               string         `json:"name"`
	Protocol           string         `json:"protocol"`
	Privacy            string         `json:"privacy"`
	EnabledInProwlarr  bool           `json:"enabledInProwlarr"`
	Categories         []CategoryView `json:"categories"`
	Selected           bool           `json:"selected"`
	IntervalSecs       int            `json:"intervalSecs"`
	SelectedCategories []int          `json:"selectedCategories"`
	Compat             CompatView     `json:"compat"`
	Testing            bool           `json:"testing"`
	Crawling           bool           `json:"crawling"`
	LastCrawlAt        *time.Time     `json:"lastCrawlAt,omitempty"`
	LastImported       *int           `json:"lastImported,omitempty"`
	LastError          *string        `json:"lastError,omitempty"`
	TorrentCount       int64          `json:"torrentCount"`
}

func (c *crawler) ConnectionInfo(ctx context.Context) (ConnectionInfo, error) {
	eff, err := c.effective(ctx)
	if err != nil {
		return ConnectionInfo{}, err
	}

	info := ConnectionInfo{
		Origin:          eff.Origin,
		URL:             eff.Connection.URL,
		HasAPIKey:       eff.Connection.APIKey != "",
		SelectionFromDB: eff.SelectionFromDB,
	}

	if !eff.SelectionFromDB {
		info.YAMLIndexerCount = len(c.config.Indexers)
	}

	c.rec.mu.Lock()
	info.LastError = c.rec.lastErr
	c.rec.mu.Unlock()

	return info, nil
}

func (c *crawler) TestConnection(ctx context.Context, rawURL, apiKey string) TestResult {
	rawURL = strings.TrimSpace(rawURL)
	if !strings.HasPrefix(rawURL, "http://") && !strings.HasPrefix(rawURL, "https://") {
		return TestResult{Error: "Enter the full address, starting with http:// or https://", ErrorCode: "invalid_url"}
	}

	if apiKey == "" {
		if eff, err := c.effective(ctx); err == nil {
			apiKey = eff.Connection.APIKey
		}
	}

	if apiKey == "" {
		return TestResult{Error: "Enter the API key (Prowlarr: Settings > General > Security)", ErrorCode: "unauthorized"}
	}

	ctx, cancel := context.WithTimeout(ctx, 15*time.Second)
	defer cancel()

	st, err := newClient(rawURL, apiKey).systemStatus(ctx)

	switch {
	case err == nil:
		return TestResult{OK: true, Version: st.Version, URL: canonicalURL(rawURL, st.URLBase)}
	case errors.Is(err, ErrUnauthorized):
		return TestResult{Error: "Prowlarr rejected the API key", ErrorCode: "unauthorized"}
	case errors.Is(err, ErrNotProwlarr):
		return TestResult{Error: "Something answered at that address, but it is not Prowlarr's API. Check the port, and add the URL base if Prowlarr uses one (for example /prowlarr)", ErrorCode: "not_prowlarr"}
	case errors.Is(err, ErrUnreachable):
		return TestResult{Error: "Could not reach Prowlarr at that address. Check the host and port, and that bitmagnet's container can reach it", ErrorCode: "unreachable"}
	default:
		return TestResult{Error: err.Error(), ErrorCode: "error"}
	}
}

func (c *crawler) SaveConnection(ctx context.Context, rawURL, apiKey string) (TestResult, error) {
	if c.connFromEnv {
		return TestResult{}, ErrEnvLocked
	}

	res := c.TestConnection(ctx, rawURL, apiKey)
	if !res.OK {
		return res, errors.New(res.Error)
	}

	if apiKey == "" {
		eff, _ := c.effective(ctx)
		apiKey = eff.Connection.APIKey
	}

	if err := c.store.SaveConnection(ctx, Connection{URL: res.URL, APIKey: apiKey}); err != nil {
		return res, err
	}

	c.rec.Kick()

	return res, nil
}

// liveClient returns the reconciler's client, or a fresh one from the
// effective configuration when the reconciler has not run yet.
func (c *crawler) liveClient(ctx context.Context) (*prowlarrClient, Effective, error) {
	eff, err := c.effective(ctx)
	if err != nil {
		return nil, eff, err
	}

	if eff.Origin == OriginNone {
		return nil, eff, ErrNotConnected
	}

	if cl := c.client.Load(); cl != nil && cl.baseURL == strings.TrimRight(eff.Connection.URL, "/") {
		return cl, eff, nil
	}

	return newClient(eff.Connection.URL, eff.Connection.APIKey), eff, nil
}

func (c *crawler) Indexers(ctx context.Context) ([]IndexerView, error) {
	cl, eff, err := c.liveClient(ctx)
	if err != nil {
		return nil, err
	}

	live, err := cl.getIndexers(ctx)
	if err != nil {
		return nil, err
	}

	states, err := c.store.Indexers(ctx)
	if err != nil {
		return nil, err
	}

	byID := make(map[int]IndexerState, len(states))
	for _, s := range states {
		byID[s.ID] = s
	}

	yamlByID := map[int]IndexerConfig{}
	if !eff.SelectionFromDB {
		for _, ic := range c.config.Indexers {
			yamlByID[ic.ID] = ic
		}
	}

	testing := c.prober.Testing()
	running := map[int]bool{}

	for _, id := range c.rec.running() {
		running[id] = true
	}

	counts := c.torrentCounts(ctx)
	static := c.self
	static.probeTitle = nil // listing must not make network calls per indexer

	out := make([]IndexerView, 0, len(live))

	for _, idx := range live {
		v := IndexerView{
			ID: idx.ID, Name: idx.Name, Protocol: idx.Protocol, Privacy: idx.Privacy,
			EnabledInProwlarr: idx.Enable, Testing: testing[idx.ID], Crawling: running[idx.ID],
			IntervalSecs: int(defaultCrawlInterval / time.Second), SelectedCategories: []int{},
			TorrentCount: counts["prowlarr-"+strconv.Itoa(idx.ID)],
			Compat:       CompatView{Status: CompatUntested},
		}

		for _, cat := range idx.Capabilities.Categories {
			v.Categories = append(v.Categories, CategoryView{ID: cat.ID, Name: cat.Name})
		}

		if s, ok := byID[idx.ID]; ok {
			v.Compat = CompatView{Status: s.CompatStatus, Reason: s.CompatReason, TestedAt: s.TestedAt}
			v.LastCrawlAt, v.LastImported, v.LastError = s.LastCrawlAt, s.LastImported, s.LastError

			if eff.SelectionFromDB {
				v.Selected, v.IntervalSecs, v.SelectedCategories = s.Enabled, int(s.Interval/time.Second), nonNil(s.Categories)
			}
		}

		if ic, ok := yamlByID[idx.ID]; ok {
			v.Selected, v.IntervalSecs, v.SelectedCategories = ic.Enabled, int(clampInterval(ic.Interval)/time.Second), nonNil(ic.Categories)
		}

		// Results saved by older versions carried a hint that now lives in the docs.
		v.Compat.Reason = strings.TrimSuffix(v.Compat.Reason, " (private trackers usually hide it)")

		// Static facts override a stale stored status (e.g. disabled in Prowlarr since the last test).
		if st, reason, needsSearch := classify(ctx, idx, static); !needsSearch {
			v.Compat = CompatView{Status: st, Reason: reason, TestedAt: v.Compat.TestedAt}
		} else if v.Compat.Status == CompatDisabled {
			// Re-enabled in Prowlarr since it was found disabled: it needs a fresh test.
			v.Compat = CompatView{Status: CompatUntested}
		}

		out = append(out, v)
	}

	sort.Slice(out, func(i, j int) bool { return strings.ToLower(out[i].Name) < strings.ToLower(out[j].Name) })

	return out, nil
}

func nonNil(v []int) []int {
	if v == nil {
		return []int{}
	}

	return v
}

// TestIndexers starts background tests. With no ids it tests every torrent
// indexer that is untested, inconclusive or failed. Returns how many started.
func (c *crawler) TestIndexers(ctx context.Context, ids []int) (int, error) {
	cl, _, err := c.liveClient(ctx)
	if err != nil {
		return 0, err
	}

	live, err := cl.getIndexers(ctx)
	if err != nil {
		return 0, err
	}

	want := map[int]bool{}
	for _, id := range ids {
		want[id] = true
	}

	var stored map[int]CompatStatus

	if len(ids) == 0 {
		states, err := c.store.Indexers(ctx)
		if err != nil {
			return 0, err
		}

		stored = make(map[int]CompatStatus, len(states))
		for _, s := range states {
			stored[s.ID] = s.CompatStatus
		}
	}

	var targets []Indexer

	for _, idx := range live {
		switch {
		case len(ids) > 0 && want[idx.ID]:
			targets = append(targets, idx)
		case len(ids) == 0 && idx.Protocol == "torrent":
			switch stored[idx.ID] {
			case "", CompatUntested, CompatInconclusive, CompatError:
				targets = append(targets, idx)
			}
		}
	}

	// Tests outlive the HTTP request; they stop with the worker.
	bg, cancel := context.WithCancel(context.Background())

	go func() {
		select {
		case <-c.stopped:
		case <-bg.Done():
		}
		cancel()
	}()

	c.prober.Start(bg, cl, targets, func() {
		cancel()
		c.rec.Kick()
	})

	return len(targets), nil
}

// SaveSelections stores the user's choices and applies them. Indexers known
// to be unusable (no hashes, usenet, disabled, self, failed) cannot be selected.
func (c *crawler) SaveSelections(ctx context.Context, sel []IndexerSelection) error {
	cl, _, err := c.liveClient(ctx)
	if err != nil {
		return err
	}

	live, err := cl.getIndexers(ctx)
	if err != nil {
		return err
	}

	liveByID := make(map[int]Indexer, len(live))
	for _, idx := range live {
		liveByID[idx.ID] = idx
	}

	states, err := c.store.Indexers(ctx)
	if err != nil {
		return err
	}

	status := make(map[int]CompatStatus, len(states))
	for _, s := range states {
		status[s.ID] = s.CompatStatus
	}

	static := c.self
	static.probeTitle = nil

	for i := range sel {
		idx, ok := liveByID[sel[i].ID]
		if !ok {
			return fmt.Errorf("%w: indexer %d is not in Prowlarr", ErrNotSelectable, sel[i].ID)
		}

		sel[i].Name = idx.Name
		sel[i].Interval = clampInterval(sel[i].Interval)

		if !sel[i].Enabled {
			continue
		}

		if st, _, needsSearch := classify(ctx, idx, static); !needsSearch {
			return fmt.Errorf("%w: %s (%s)", ErrNotSelectable, idx.Name, st)
		}

		if st, ok := status[idx.ID]; ok && !st.Selectable() {
			return fmt.Errorf("%w: %s (%s)", ErrNotSelectable, idx.Name, st)
		}
	}

	if err := c.store.SaveSelections(ctx, sel); err != nil {
		return err
	}

	c.rec.Kick()

	return nil
}

// ImportYAML copies the config.yml Prowlarr connection (unless env or the
// database already provides one) and its indexer list into the database.
func (c *crawler) ImportYAML(ctx context.Context) (int, error) {
	if c.config.URL == "" || c.config.APIKey == "" {
		return 0, ErrNothingToImport
	}

	eff, err := c.effective(ctx)
	if err != nil {
		return 0, err
	}

	if eff.Origin == OriginYAML {
		if err := c.store.SaveConnection(ctx, Connection{URL: c.config.URL, APIKey: c.config.APIKey}); err != nil {
			return 0, err
		}
	}

	names := map[int]string{}

	if cl, _, err := c.liveClient(ctx); err == nil {
		if live, err := cl.getIndexers(ctx); err == nil {
			for _, idx := range live {
				names[idx.ID] = idx.Name
			}
		}
	}

	sel := make([]IndexerSelection, 0, len(c.config.Indexers))
	for _, ic := range c.config.Indexers {
		sel = append(sel, IndexerSelection{
			ID: ic.ID, Name: names[ic.ID], Enabled: ic.Enabled,
			Interval: clampInterval(ic.Interval), Categories: ic.Categories,
		})
	}

	if err := c.store.SaveSelections(ctx, sel); err != nil {
		return 0, err
	}

	c.rec.Kick()

	return len(sel), nil
}

// torrentCounts returns imported torrents per Prowlarr source. The query is an
// index-only scan that takes ~2 s cold on a 15M-row table, so results are
// cached for 5 minutes and refreshed in the background (stale-while-revalidate).
func (c *crawler) torrentCounts(ctx context.Context) map[string]int64 {
	countsCache.mu.Lock()
	counts, at := countsCache.counts, countsCache.at
	stale := counts == nil || time.Since(at) > 5*time.Minute
	startRefresh := stale && counts != nil && !countsCache.refreshing

	if startRefresh {
		countsCache.refreshing = true
	}
	countsCache.mu.Unlock()

	switch {
	case counts == nil:
		return c.refreshCounts(ctx)
	case startRefresh:
		go func() {
			bg, cancel := context.WithTimeout(context.Background(), time.Minute)
			defer cancel()
			c.refreshCounts(bg)
		}()
	}

	return counts
}

func (c *crawler) refreshCounts(ctx context.Context) map[string]int64 {
	defer func() {
		countsCache.mu.Lock()
		countsCache.refreshing = false
		countsCache.mu.Unlock()
	}()

	if c.db == nil {
		return map[string]int64{}
	}

	d, err := c.db.Get()
	if err != nil {
		return map[string]int64{}
	}

	ctx, cancel := context.WithTimeout(ctx, 30*time.Second)
	defer cancel()

	var rows []struct {
		Source string
		N      int64
	}

	// A range instead of LIKE 'prowlarr-%' so the source index is usable under any collation.
	if err := d.WithContext(ctx).Raw(`SELECT source, count(*) AS n FROM torrents_torrent_sources
		WHERE source >= 'prowlarr-' AND source < 'prowlarr.' GROUP BY source`).Scan(&rows).Error; err != nil {
		c.logger.Debugw("prowlarr: torrent counts failed", "error", err)
		return map[string]int64{}
	}

	counts := make(map[string]int64, len(rows))
	for _, r := range rows {
		counts[r.Source] = r.N
	}

	countsCache.mu.Lock()
	countsCache.counts, countsCache.at = counts, time.Now()
	countsCache.mu.Unlock()

	return counts
}

var countsCache struct {
	mu         sync.Mutex
	at         time.Time
	counts     map[string]int64
	refreshing bool
}
