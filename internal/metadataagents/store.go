package metadataagents

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"gorm.io/gorm"
)

// Agent kinds.
const (
	KindTMDB = "tmdb" // built in; one row, cannot be removed
	KindPlex = "plex" // any server speaking the Plex metadata provider format
	KindABS  = "abs"  // an Audiobookshelf custom metadata provider (books)
)

// Row is one agent as stored.
type Row struct {
	ID            int       `gorm:"column:id;primaryKey" json:"id"`
	Kind          string    `gorm:"column:kind" json:"kind"`
	Name          string    `gorm:"column:name" json:"name"`
	URL           string    `gorm:"column:url" json:"url"`
	Token         string    `gorm:"column:token" json:"-"`
	Source        string    `gorm:"column:source" json:"source"`
	ContentTypes  string    `gorm:"column:content_types" json:"-"`
	Enabled       bool      `gorm:"column:enabled" json:"enabled"`
	Position      int       `gorm:"column:position" json:"position"`
	RatePerSecond int       `gorm:"column:rate_per_second" json:"ratePerSecond"`
	DailyCap      int       `gorm:"column:daily_cap" json:"dailyCap"`                 // calls a day for new torrents; 0 = no limit
	BacklogCap    int       `gorm:"column:backlog_daily_cap" json:"backlogDailyCap"` // calls a day for backfill; 0 = no limit
	TrustScore    bool      `gorm:"column:trust_server_score" json:"trustServerScore"`
	CreatedAt     time.Time `gorm:"column:created_at;<-:create" json:"createdAt"`
	UpdatedAt     time.Time `gorm:"column:updated_at" json:"updatedAt"`
}

func (Row) TableName() string { return "metadata_agents" }

// Types returns the content types the agent is asked about.
func (r Row) Types() []string {
	var out []string

	for _, t := range strings.Split(r.ContentTypes, ",") {
		if t = strings.TrimSpace(t); t != "" {
			out = append(out, t)
		}
	}

	return out
}

// Supports reports whether the agent is asked about this content type.
func (r Row) Supports(contentType string) bool {
	for _, t := range r.Types() {
		if t == contentType {
			return true
		}
	}

	return false
}

// Store reads and writes agents.
type Store struct {
	DB lazy.Lazy[*gorm.DB]
}

var ErrNotFound = errors.New("metadata agent not found")

func (s Store) List(ctx context.Context) ([]Row, error) {
	db, err := s.DB.Get()
	if err != nil {
		return nil, err
	}

	var rows []Row
	err = db.WithContext(ctx).Order("position, id").Find(&rows).Error

	return rows, err
}

func (s Store) Get(ctx context.Context, id int) (Row, error) {
	db, err := s.DB.Get()
	if err != nil {
		return Row{}, err
	}

	var row Row

	res := db.WithContext(ctx).Where("id = ?", id).Limit(1).Find(&row)
	if res.Error != nil {
		return Row{}, res.Error
	}

	if res.RowsAffected == 0 {
		return Row{}, ErrNotFound
	}

	return row, nil
}

// Create adds an agent at the bottom of the order, registering its source key.
func (s Store) Create(ctx context.Context, row Row) (Row, error) {
	db, err := s.DB.Get()
	if err != nil {
		return Row{}, err
	}

	err = db.WithContext(ctx).Transaction(func(tx *gorm.DB) error {
		var taken int64
		if err := tx.Raw(`SELECT count(*) FROM metadata_agents WHERE source = ?`, row.Source).Scan(&taken).Error; err != nil {
			return err
		}

		if taken > 0 {
			return fmt.Errorf("another agent already uses the source %q", row.Source)
		}

		if err := tx.Exec(`INSERT INTO metadata_sources (key, name, created_at, updated_at)
VALUES (?, ?, now(), now()) ON CONFLICT (key) DO NOTHING`, row.Source, row.Name).Error; err != nil {
			return err
		}

		if err := tx.Raw(`SELECT coalesce(max(position), -1) + 1 FROM metadata_agents`).Scan(&row.Position).Error; err != nil {
			return err
		}

		row.ID = 0
		row.CreatedAt = time.Now()
		row.UpdatedAt = row.CreatedAt

		return tx.Create(&row).Error
	})

	return row, err
}

// Update saves the editable fields. The kind and source never change.
func (s Store) Update(ctx context.Context, row Row, keepToken bool) error {
	db, err := s.DB.Get()
	if err != nil {
		return err
	}

	fields := map[string]any{
		"name":               row.Name,
		"url":                row.URL,
		"content_types":      row.ContentTypes,
		"enabled":            row.Enabled,
		"rate_per_second":    row.RatePerSecond,
		"daily_cap":          row.DailyCap,
		"backlog_daily_cap":  row.BacklogCap,
		"trust_server_score": row.TrustScore,
		"updated_at":         time.Now(),
	}
	if !keepToken {
		fields["token"] = row.Token
	}

	res := db.WithContext(ctx).Model(&Row{}).Where("id = ?", row.ID).Updates(fields)
	if res.Error == nil && res.RowsAffected == 0 {
		return ErrNotFound
	}

	return res.Error
}

// Delete removes a user-defined agent. Its matches stay unless purged first.
func (s Store) Delete(ctx context.Context, id int) error {
	db, err := s.DB.Get()
	if err != nil {
		return err
	}

	res := db.WithContext(ctx).Exec(`DELETE FROM metadata_agents WHERE id = ? AND kind <> ?`, id, KindTMDB)
	if res.Error == nil && res.RowsAffected == 0 {
		return ErrNotFound
	}

	return res.Error
}

// Reorder sets positions from the given order of IDs.
func (s Store) Reorder(ctx context.Context, ids []int) error {
	db, err := s.DB.Get()
	if err != nil {
		return err
	}

	return db.WithContext(ctx).Transaction(func(tx *gorm.DB) error {
		for i, id := range ids {
			if err := tx.Exec(`UPDATE metadata_agents SET position = ?, updated_at = now() WHERE id = ?`, i, id).Error; err != nil {
				return err
			}
		}

		return nil
	})
}

// Usage is one agent's counters for one day. Requests are for new torrents,
// BacklogRequests for backfill; each has its own daily limit.
type Usage struct {
	Requests        int64 `json:"requests"`
	BacklogRequests int64 `json:"backlogRequests"`
	Lookups         int64 `json:"lookups"`
	Matches         int64 `json:"matches"`
}

// UsageOn loads every agent's counters for a day.
func (s Store) UsageOn(ctx context.Context, day string) (map[int]Usage, error) {
	db, err := s.DB.Get()
	if err != nil {
		return nil, err
	}

	var rows []struct {
		AgentID         int
		Requests        int64
		BacklogRequests int64
		Lookups         int64
		Matches         int64
	}

	err = db.WithContext(ctx).Raw(`SELECT agent_id, requests, backlog_requests, lookups, matches
FROM metadata_agent_usage WHERE day = ?`, day).Scan(&rows).Error

	out := make(map[int]Usage, len(rows))
	for _, r := range rows {
		out[r.AgentID] = Usage{Requests: r.Requests, BacklogRequests: r.BacklogRequests, Lookups: r.Lookups, Matches: r.Matches}
	}

	return out, err
}

// SaveUsage writes counters (absolute values) for a day.
func (s Store) SaveUsage(ctx context.Context, day string, usage map[int]Usage) error {
	if len(usage) == 0 {
		return nil
	}

	db, err := s.DB.Get()
	if err != nil {
		return err
	}

	return db.WithContext(ctx).Transaction(func(tx *gorm.DB) error {
		for id, u := range usage {
			if err := tx.Exec(`INSERT INTO metadata_agent_usage (agent_id, day, requests, backlog_requests, lookups, matches)
SELECT ?, ?, ?, ?, ?, ? WHERE EXISTS (SELECT 1 FROM metadata_agents WHERE id = ?)
ON CONFLICT (agent_id, day) DO UPDATE SET requests = EXCLUDED.requests, backlog_requests = EXCLUDED.backlog_requests,
  lookups = EXCLUDED.lookups, matches = EXCLUDED.matches`,
				id, day, u.Requests, u.BacklogRequests, u.Lookups, u.Matches, id).Error; err != nil {
				return err
			}
		}

		return tx.Exec(`DELETE FROM metadata_agent_usage WHERE day < current_date - 30`).Error
	})
}
