package prowlarr

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"strconv"
	"strings"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"gorm.io/gorm"
)

// CompatStatus is the outcome of checking whether an indexer can feed bitmagnet.
type CompatStatus string

const (
	CompatUntested     CompatStatus = "untested"
	CompatCompatible   CompatStatus = "compatible"
	CompatNoHashes     CompatStatus = "no_hashes"
	CompatInconclusive CompatStatus = "inconclusive"
	CompatError        CompatStatus = "error"
	CompatUsenet       CompatStatus = "usenet"
	CompatDisabled     CompatStatus = "disabled"
	CompatSelf         CompatStatus = "self"
)

// Selectable reports whether an indexer with this status may be crawled.
func (s CompatStatus) Selectable() bool {
	return s == CompatCompatible || s == CompatInconclusive || s == CompatUntested
}

// Connection is the Prowlarr address and API key stored from the UI.
type Connection struct {
	URL    string `json:"url"`
	APIKey string `json:"api_key"`
}

// IndexerState is what bitmagnet remembers about one Prowlarr indexer.
type IndexerState struct {
	ID           int
	Name         string
	Enabled      bool
	Interval     time.Duration
	Categories   []int
	CompatStatus CompatStatus
	CompatReason string
	TestedAt     *time.Time
	LastCrawlAt  *time.Time
	LastImported *int
	LastError    *string
}

// IndexerSelection is the user's choice for one indexer.
type IndexerSelection struct {
	ID         int
	Name       string
	Enabled    bool
	Interval   time.Duration
	Categories []int
}

type Store interface {
	Connection(ctx context.Context) (Connection, bool, error)
	SaveConnection(ctx context.Context, c Connection) error
	Indexers(ctx context.Context) ([]IndexerState, error)
	SelectionManaged(ctx context.Context) (bool, error)
	SaveSelections(ctx context.Context, sel []IndexerSelection) error
	SaveProbe(ctx context.Context, id int, name string, status CompatStatus, reason string) error
	RecordCrawl(ctx context.Context, id int, imported int, crawlErr error) error
	// SelfIndexerIDs are the Prowlarr indexers bitmagnet registered as itself.
	SelfIndexerIDs(ctx context.Context) ([]int, error)
	AddSelfIndexerID(ctx context.Context, id int) error
	// PendingEnable lists self indexers saved paused (see register.go).
	PendingEnable(ctx context.Context) ([]int, error)
	SetPendingEnable(ctx context.Context, id int, pending bool) error
}

const (
	connectionKey = "prowlarr.connection"
	managedKey    = "prowlarr.selection_managed"
	selfIDsKey    = "prowlarr.self_indexer_ids"
	pendingKey    = "prowlarr.self_pending_enable"
)

// SelectionManaged reports whether indexer selections have been saved from
// the UI (or imported), i.e. whether the database owns the selection.
func (s gormStore) SelectionManaged(ctx context.Context) (bool, error) {
	d, err := s.get(ctx)
	if err != nil {
		return false, err
	}

	var n int64
	err = d.Raw(`SELECT count(*) FROM settings WHERE key = ?`, managedKey).Scan(&n).Error

	return n > 0, err
}

type gormStore struct {
	db lazy.Lazy[*gorm.DB]
}

func NewStore(db lazy.Lazy[*gorm.DB]) Store {
	return gormStore{db: db}
}

func (s gormStore) get(ctx context.Context) (*gorm.DB, error) {
	d, err := s.db.Get()
	if err != nil {
		return nil, err
	}

	return d.WithContext(ctx), nil
}

func (s gormStore) Connection(ctx context.Context) (Connection, bool, error) {
	d, err := s.get(ctx)
	if err != nil {
		return Connection{}, false, err
	}

	var raw []string
	if err := d.Raw(`SELECT value::text FROM settings WHERE key = ?`, connectionKey).Scan(&raw).Error; err != nil {
		return Connection{}, false, err
	}

	if len(raw) == 0 {
		return Connection{}, false, nil
	}

	var c Connection
	if err := json.Unmarshal([]byte(raw[0]), &c); err != nil {
		return Connection{}, false, fmt.Errorf("stored Prowlarr connection is unreadable: %w", err)
	}

	return c, true, nil
}

func (s gormStore) SaveConnection(ctx context.Context, c Connection) error {
	d, err := s.get(ctx)
	if err != nil {
		return err
	}

	value, err := json.Marshal(c)
	if err != nil {
		return err
	}

	return d.Exec(`INSERT INTO settings (key, value, updated_at) VALUES (?, ?::jsonb, now())
		ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`,
		connectionKey, string(value)).Error
}

type indexerRow struct {
	IndexerID    int
	Name         *string
	Enabled      bool
	IntervalSecs int
	Categories   string
	CompatStatus string
	CompatReason *string
	TestedAt     *time.Time
	LastCrawlAt  *time.Time
	LastImported *int
	LastError    *string
}

func (s gormStore) Indexers(ctx context.Context) ([]IndexerState, error) {
	d, err := s.get(ctx)
	if err != nil {
		return nil, err
	}

	var rows []indexerRow
	if err := d.Raw(`SELECT indexer_id, name, enabled, interval_secs, categories::text AS categories,
			compat_status, compat_reason, tested_at, last_crawl_at, last_imported, last_error
		FROM prowlarr_indexer_state ORDER BY indexer_id`).Scan(&rows).Error; err != nil {
		return nil, err
	}

	out := make([]IndexerState, 0, len(rows))

	for _, r := range rows {
		cats, err := parseIntArray(r.Categories)
		if err != nil {
			return nil, fmt.Errorf("indexer %d categories: %w", r.IndexerID, err)
		}

		st := IndexerState{
			ID:           r.IndexerID,
			Enabled:      r.Enabled,
			Interval:     time.Duration(r.IntervalSecs) * time.Second,
			Categories:   cats,
			CompatStatus: CompatStatus(r.CompatStatus),
			TestedAt:     r.TestedAt,
			LastCrawlAt:  r.LastCrawlAt,
			LastImported: r.LastImported,
			LastError:    r.LastError,
		}
		if r.Name != nil {
			st.Name = *r.Name
		}

		if r.CompatReason != nil {
			st.CompatReason = *r.CompatReason
		}

		out = append(out, st)
	}

	return out, nil
}

// SaveSelections upserts the listed indexers in one transaction. It never
// touches last_seen_publish_date, so crawl high-water marks survive.
func (s gormStore) SaveSelections(ctx context.Context, sel []IndexerSelection) error {
	d, err := s.get(ctx)
	if err != nil {
		return err
	}

	return d.Transaction(func(tx *gorm.DB) error {
		// From the first save on, the database owns the indexer selection and
		// any config.yml indexer list is ignored.
		if err := tx.Exec(`INSERT INTO settings (key, value) VALUES (?, 'true'::jsonb)
			ON CONFLICT (key) DO NOTHING`, managedKey).Error; err != nil {
			return err
		}

		for _, x := range sel {
			if err := tx.Exec(`INSERT INTO prowlarr_indexer_state (indexer_id, name, enabled, interval_secs, categories)
				VALUES (?, NULLIF(?, ''), ?, ?, ?::int[])
				ON CONFLICT (indexer_id) DO UPDATE SET
					name = COALESCE(EXCLUDED.name, prowlarr_indexer_state.name),
					enabled = EXCLUDED.enabled,
					interval_secs = EXCLUDED.interval_secs,
					categories = EXCLUDED.categories`,
				x.ID, x.Name, x.Enabled, int(x.Interval/time.Second), intArrayLiteral(x.Categories)).Error; err != nil {
				return fmt.Errorf("indexer %d: %w", x.ID, err)
			}
		}

		return nil
	})
}

func (s gormStore) SaveProbe(ctx context.Context, id int, name string, status CompatStatus, reason string) error {
	d, err := s.get(ctx)
	if err != nil {
		return err
	}

	return d.Exec(`INSERT INTO prowlarr_indexer_state (indexer_id, name, compat_status, compat_reason, tested_at)
		VALUES (?, NULLIF(?, ''), ?, NULLIF(?, ''), now())
		ON CONFLICT (indexer_id) DO UPDATE SET
			name = COALESCE(EXCLUDED.name, prowlarr_indexer_state.name),
			compat_status = EXCLUDED.compat_status,
			compat_reason = EXCLUDED.compat_reason,
			tested_at = EXCLUDED.tested_at`,
		id, name, string(status), reason).Error
}

func (s gormStore) RecordCrawl(ctx context.Context, id int, imported int, crawlErr error) error {
	d, err := s.get(ctx)
	if err != nil {
		return err
	}

	var errText *string

	if crawlErr != nil {
		msg := crawlErr.Error()
		errText = &msg
	}

	return d.Exec(`INSERT INTO prowlarr_indexer_state (indexer_id, last_crawl_at, last_imported, last_error)
		VALUES (?, now(), ?, ?)
		ON CONFLICT (indexer_id) DO UPDATE SET
			last_crawl_at = EXCLUDED.last_crawl_at,
			last_imported = EXCLUDED.last_imported,
			last_error = EXCLUDED.last_error`,
		id, imported, errText).Error
}

func intArrayLiteral(v []int) string {
	parts := make([]string, len(v))
	for i, n := range v {
		parts[i] = strconv.Itoa(n)
	}

	return "{" + strings.Join(parts, ",") + "}"
}

func parseIntArray(s string) ([]int, error) {
	s = strings.TrimSpace(s)
	if !strings.HasPrefix(s, "{") || !strings.HasSuffix(s, "}") {
		return nil, errors.New("not a Postgres array: " + s)
	}

	s = strings.TrimSpace(s[1 : len(s)-1])
	if s == "" {
		return []int{}, nil
	}

	parts := strings.Split(s, ",")
	out := make([]int, 0, len(parts))

	for _, p := range parts {
		n, err := strconv.Atoi(strings.TrimSpace(p))
		if err != nil {
			return nil, err
		}

		out = append(out, n)
	}

	return out, nil
}

func (s gormStore) SelfIndexerIDs(ctx context.Context) ([]int, error) {
	d, err := s.get(ctx)
	if err != nil {
		return nil, err
	}

	var raw string
	if err := d.Raw(`SELECT COALESCE((SELECT value::text FROM settings WHERE key = ?), '[]')`, selfIDsKey).
		Scan(&raw).Error; err != nil {
		return nil, err
	}

	var ids []int

	return ids, json.Unmarshal([]byte(raw), &ids)
}

func (s gormStore) AddSelfIndexerID(ctx context.Context, id int) error {
	ids, err := s.SelfIndexerIDs(ctx)
	if err != nil {
		return err
	}

	for _, x := range ids {
		if x == id {
			return nil
		}
	}

	d, err := s.get(ctx)
	if err != nil {
		return err
	}

	v, _ := json.Marshal(append(ids, id))

	return d.Exec(`INSERT INTO settings (key, value, updated_at) VALUES (?, ?::jsonb, now())
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`, selfIDsKey, string(v)).Error
}

func (s gormStore) intList(ctx context.Context, key string) ([]int, error) {
	d, err := s.get(ctx)
	if err != nil {
		return nil, err
	}

	var raw string
	if err := d.Raw(`SELECT COALESCE((SELECT value::text FROM settings WHERE key = ?), '[]')`, key).
		Scan(&raw).Error; err != nil {
		return nil, err
	}

	var ids []int

	return ids, json.Unmarshal([]byte(raw), &ids)
}

func (s gormStore) PendingEnable(ctx context.Context) ([]int, error) {
	return s.intList(ctx, pendingKey)
}

func (s gormStore) SetPendingEnable(ctx context.Context, id int, pending bool) error {
	ids, err := s.intList(ctx, pendingKey)
	if err != nil {
		return err
	}

	out := make([]int, 0, len(ids)+1)
	for _, x := range ids {
		if x != id {
			out = append(out, x)
		}
	}

	if pending {
		out = append(out, id)
	}

	d, err := s.get(ctx)
	if err != nil {
		return err
	}

	v, _ := json.Marshal(out)

	return d.Exec(`INSERT INTO settings (key, value, updated_at) VALUES (?, ?::jsonb, now())
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`, pendingKey, string(v)).Error
}
