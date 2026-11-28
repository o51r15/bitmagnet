// Package dhtnodes lets DHT crawlers run on other machines. A node crawls the
// DHT and sends what it finds to the main install over HTTP; the main does all
// the reading and writing, so the database never leaves the main.
package dhtnodes

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"errors"
	"strings"
	"sync"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"gorm.io/gorm"
)

// TokenPrefix starts every node token, so a leaked one is easy to recognise.
const TokenPrefix = "bmn_"

var (
	ErrUnknownToken = errors.New("unknown or revoked node token")
	ErrNotFound     = errors.New("node not found")
	ErrInvalid      = errors.New("invalid node settings")
)

// Node is one paired DHT node.
type Node struct {
	ID            int             `gorm:"column:id;primaryKey" json:"id"`
	Name          string          `gorm:"column:name" json:"name"`
	TokenHash     []byte          `gorm:"column:token_hash" json:"-"`
	TokenHint     string          `gorm:"column:token_hint" json:"tokenHint"`
	Paused        bool            `gorm:"column:paused" json:"paused"`
	ScalingFactor *int            `gorm:"column:scaling_factor" json:"scalingFactor"`
	Version       string          `gorm:"column:version" json:"version"`
	LastAddress   string          `gorm:"column:last_address" json:"lastAddress"`
	LastSeenAt    *time.Time      `gorm:"column:last_seen_at" json:"lastSeenAt"`
	Stats         json.RawMessage `gorm:"column:stats;type:jsonb" json:"stats"`
	TorrentsTotal int64           `gorm:"column:torrents_total" json:"torrentsTotal"`
	ScrapesTotal  int64           `gorm:"column:scrapes_total" json:"scrapesTotal"`
	CreatedAt     time.Time       `gorm:"column:created_at;<-:create" json:"createdAt"`
	UpdatedAt     time.Time       `gorm:"column:updated_at" json:"updatedAt"`
}

func (Node) TableName() string { return "dht_nodes" }

// Store keeps the node list. Token lookups are cached in memory; every change
// made through the Store drops the cache, so a revoked token stops working at
// once.
type Store struct {
	DB lazy.Lazy[*gorm.DB]

	mu        sync.Mutex
	cache     map[string]cachedNode
	summary   Summary
	summaryAt time.Time
}

type cachedNode struct {
	node    Node
	expires time.Time
}

const cacheTTL = 30 * time.Second

func NewStore(db lazy.Lazy[*gorm.DB]) *Store {
	return &Store{DB: db}
}

func newToken() (token string, hash []byte, hint string, err error) {
	b := make([]byte, 32)
	if _, err := rand.Read(b); err != nil {
		return "", nil, "", err
	}

	token = TokenPrefix + base64.RawURLEncoding.EncodeToString(b)

	return token, hashToken(token), token[len(token)-4:], nil
}

func hashToken(token string) []byte {
	h := sha256.Sum256([]byte(token))
	return h[:]
}

func (s *Store) db(ctx context.Context) (*gorm.DB, error) {
	db, err := s.DB.Get()
	if err != nil {
		return nil, err
	}

	return db.WithContext(ctx), nil
}

func (s *Store) dropCache() {
	s.mu.Lock()
	s.cache = nil
	s.summaryAt = time.Time{}
	s.mu.Unlock()
}

func cleanName(name string) (string, error) {
	name = strings.TrimSpace(name)
	if name == "" || len(name) > 80 {
		return "", ErrInvalid
	}

	return name, nil
}

// Create adds a node and returns its token. The token is not stored and cannot
// be shown again.
func (s *Store) Create(ctx context.Context, name string) (Node, string, error) {
	name, err := cleanName(name)
	if err != nil {
		return Node{}, "", err
	}

	db, err := s.db(ctx)
	if err != nil {
		return Node{}, "", err
	}

	token, hash, hint, err := newToken()
	if err != nil {
		return Node{}, "", err
	}

	n := Node{Name: name, TokenHash: hash, TokenHint: hint, Stats: json.RawMessage(`{}`)}
	if err := db.Create(&n).Error; err != nil {
		return Node{}, "", err
	}

	return n, token, nil
}

func (s *Store) List(ctx context.Context) ([]Node, error) {
	db, err := s.db(ctx)
	if err != nil {
		return nil, err
	}

	var out []Node
	err = db.Order("id").Find(&out).Error

	return out, err
}

func (s *Store) Get(ctx context.Context, id int) (Node, error) {
	db, err := s.db(ctx)
	if err != nil {
		return Node{}, err
	}

	var n Node
	if err := db.First(&n, id).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return Node{}, ErrNotFound
		}

		return Node{}, err
	}

	return n, nil
}

// Patch changes a node's settings; nil fields are left alone.
type Patch struct {
	Name   *string `json:"name"`
	Paused *bool   `json:"paused"`
	// ScalingFactor sets the node's own crawl speed; 0 follows the main.
	ScalingFactor *int `json:"scalingFactor"`
}

func (s *Store) Update(ctx context.Context, id int, p Patch) (Node, error) {
	set := map[string]any{"updated_at": time.Now()}

	if p.Name != nil {
		name, err := cleanName(*p.Name)
		if err != nil {
			return Node{}, err
		}

		set["name"] = name
	}

	if p.Paused != nil {
		set["paused"] = *p.Paused
	}

	if p.ScalingFactor != nil {
		switch f := *p.ScalingFactor; {
		case f == 0:
			set["scaling_factor"] = nil
		case f >= 1 && f <= 100:
			set["scaling_factor"] = f
		default:
			return Node{}, ErrInvalid
		}
	}

	if err := s.exec(ctx, id, func(db *gorm.DB) *gorm.DB { return db.Updates(set) }); err != nil {
		return Node{}, err
	}

	return s.Get(ctx, id)
}

// RotateToken gives a node a new token; the old one stops working at once.
func (s *Store) RotateToken(ctx context.Context, id int) (string, error) {
	token, hash, hint, err := newToken()
	if err != nil {
		return "", err
	}

	err = s.exec(ctx, id, func(db *gorm.DB) *gorm.DB {
		return db.Updates(map[string]any{"token_hash": hash, "token_hint": hint, "updated_at": time.Now()})
	})

	return token, err
}

func (s *Store) Delete(ctx context.Context, id int) error {
	return s.exec(ctx, id, func(db *gorm.DB) *gorm.DB { return db.Delete(&Node{}) })
}

func (s *Store) exec(ctx context.Context, id int, fn func(*gorm.DB) *gorm.DB) error {
	db, err := s.db(ctx)
	if err != nil {
		return err
	}

	res := fn(db.Model(&Node{}).Where("id = ?", id))

	s.dropCache()

	if res.Error != nil {
		return res.Error
	}

	if res.RowsAffected == 0 {
		return ErrNotFound
	}

	return nil
}

// Authenticate finds the node a token belongs to.
func (s *Store) Authenticate(ctx context.Context, token string) (Node, error) {
	if !strings.HasPrefix(token, TokenPrefix) || len(token) > 100 {
		return Node{}, ErrUnknownToken
	}

	key := string(hashToken(token))

	s.mu.Lock()
	if c, ok := s.cache[key]; ok && time.Now().Before(c.expires) {
		s.mu.Unlock()
		return c.node, nil
	}
	s.mu.Unlock()

	db, err := s.db(ctx)
	if err != nil {
		return Node{}, err
	}

	var n Node
	if err := db.Where("token_hash = ?", []byte(key)).First(&n).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return Node{}, ErrUnknownToken
		}

		return Node{}, err
	}

	s.mu.Lock()
	if s.cache == nil {
		s.cache = map[string]cachedNode{}
	}
	s.cache[key] = cachedNode{node: n, expires: time.Now().Add(cacheTTL)}
	s.mu.Unlock()

	return n, nil
}

// Seen records a heartbeat or hello.
func (s *Store) Seen(ctx context.Context, id int, version, addr string, stats json.RawMessage) error {
	db, err := s.db(ctx)
	if err != nil {
		return err
	}

	set := map[string]any{"last_seen_at": time.Now(), "last_address": addr}
	if version != "" {
		set["version"] = version
	}

	if len(stats) > 0 && json.Valid(stats) {
		set["stats"] = stats
	}

	return db.Model(&Node{}).Where("id = ?", id).Updates(set).Error
}

// AddCounts adds to a node's running totals of torrents and scrapes sent.
func (s *Store) AddCounts(ctx context.Context, id int, torrents, scrapes int) error {
	if torrents == 0 && scrapes == 0 {
		return nil
	}

	db, err := s.db(ctx)
	if err != nil {
		return err
	}

	return db.Model(&Node{}).Where("id = ?", id).Updates(map[string]any{
		"torrents_total": gorm.Expr("torrents_total + ?", torrents),
		"scrapes_total":  gorm.Expr("scrapes_total + ?", scrapes),
	}).Error
}
