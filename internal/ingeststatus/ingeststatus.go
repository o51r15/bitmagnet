// Package ingeststatus reports, per torrent source, when the source last added
// a torrent and how many it added in the last 24 hours.
//
// The values come from torrents_torrent_sources in the database, so they are
// correct regardless of which process wrote the rows (the main instance, the
// DHT sidecar, an import). An in-process gauge would only see its own writes.
package ingeststatus

import (
	"context"
	"sync"
	"time"

	"gorm.io/gorm"
)

// SourceStatus is the ingest state of one torrent source.
//
// LastAddedAt is nil when the source added nothing within Window; the UI
// shows that as "nothing in the last 7 days".
type SourceStatus struct {
	Source      string     `json:"source"`
	Name        string     `json:"name"`
	LastAddedAt *time.Time `json:"lastAddedAt"`
	Added24h    int64      `json:"added24h"`
	Added7d     int64      `json:"added7d"`
}

// Window is how far back Query looks for activity.
const Window = 7 * 24 * time.Hour

// Query returns the status of every known source, newest activity first.
//
// It is one range scan over the created_at index limited to Window, grouped
// by source (about 150 ms on a 15M-link production table). A per-source
// "latest row ever" lookup looks cheaper but is not: the planner walks the
// created_at index backwards filtering by source, which for an idle source
// means scanning millions of rows.
func Query(ctx context.Context, db *gorm.DB) ([]SourceStatus, error) {
	var out []SourceStatus

	err := db.WithContext(ctx).Raw(`
		SELECT ts.key AS source,
		       ts.name AS name,
		       a.last_added_at,
		       coalesce(a.added24h, 0) AS added24h,
		       coalesce(a.added7d, 0) AS added7d
		FROM torrent_sources ts
		LEFT JOIN (
		    SELECT source,
		           max(created_at) AS last_added_at,
		           count(*) FILTER (WHERE created_at > now() - make_interval(hours => 24)) AS added24h,
		           count(*) AS added7d
		    FROM torrents_torrent_sources
		    WHERE created_at > now() - make_interval(secs => ?)
		    GROUP BY source
		) a ON a.source = ts.key
		ORDER BY a.last_added_at DESC NULLS LAST, ts.key`, Window.Seconds()).Scan(&out).Error

	return out, err
}

// Cache memoizes Query for a short TTL so a dashboard polling every few
// seconds costs at most one query per TTL.
type Cache struct {
	ttl  time.Duration
	db   func() (*gorm.DB, error)
	mu   sync.Mutex
	at   time.Time
	last []SourceStatus
}

func NewCache(ttl time.Duration, db func() (*gorm.DB, error)) *Cache {
	return &Cache{ttl: ttl, db: db}
}

func (c *Cache) Get(ctx context.Context) ([]SourceStatus, error) {
	c.mu.Lock()
	defer c.mu.Unlock()

	if c.last != nil && time.Since(c.at) < c.ttl {
		return c.last, nil
	}

	db, err := c.db()
	if err != nil {
		return nil, err
	}

	res, err := Query(ctx, db)
	if err != nil {
		return nil, err
	}

	if res == nil {
		res = []SourceStatus{}
	}

	c.last, c.at = res, time.Now()

	return res, nil
}
