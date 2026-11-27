// Package setup backs the first-run wizard: which steps are done, the TMDB key
// test and the storage-mode presets. Step state is computed from the real
// configuration, so the checklist stays true when settings change later; only
// "completed" and "skipped" are stored.
package setup

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"slices"
	"strings"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/auth"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/prowlarr"
	"github.com/bitmagnet-io/bitmagnet/internal/settings"
	"github.com/bitmagnet-io/bitmagnet/internal/storageguard"
	"gorm.io/gorm"
)

const (
	keyCompleted = "setup.completed"
	keySkipped   = "setup.skipped"
)

// Steps in wizard order.
var Steps = []string{"password", "tmdb", "mode", "prowlarr", "arr"}

type StepState string

const (
	StepDone    StepState = "done"
	StepSkipped StepState = "skipped"
	StepTodo    StepState = "todo"
)

type Status struct {
	Completed bool                 `json:"completed"`
	Steps     map[string]StepState `json:"steps"`
}

// Store is the slice of the settings table setup needs.
type Store interface {
	Get(ctx context.Context, key string) (json.RawMessage, bool, error)
	Put(ctx context.Context, key string, value json.RawMessage) error
}

// Settings is the part of the settings service setup uses.
type Settings interface {
	Tree(ctx context.Context) (settings.Tree, error)
	ApplyInternal(ctx context.Context, ch settings.Change) ([]string, error)
	IsLocked(path string) bool
}

// Prowlarr is the part of the Prowlarr manager setup uses.
type Prowlarr interface {
	ConnectionInfo(ctx context.Context) (prowlarr.ConnectionInfo, error)
	Registered(ctx context.Context) (bool, error)
}

type Service struct {
	store    Store
	settings Settings
	auth     *auth.Service
	prowlarr Prowlarr
	tmdbTest func(ctx context.Context, apiKey string) error
	now      func() time.Time
}

func NewService(store Store, st Settings, a *auth.Service, p Prowlarr, tmdbTest func(context.Context, string) error) *Service {
	return &Service{store: store, settings: st, auth: a, prowlarr: p, tmdbTest: tmdbTest, now: time.Now}
}

func (s *Service) Status(ctx context.Context) (Status, error) {
	out := Status{Steps: map[string]StepState{}}

	if raw, ok, err := s.store.Get(ctx, keyCompleted); err != nil {
		return out, err
	} else if ok {
		_ = json.Unmarshal(raw, &out.Completed)
	}

	skipped, err := s.skipped(ctx)
	if err != nil {
		return out, err
	}

	tree, err := s.settings.Tree(ctx)
	if err != nil {
		return out, err
	}

	source := map[string]string{}
	for _, f := range tree.Fields {
		source[f.Path] = f.Source
	}

	configured := func(p string) bool { s, ok := source[p]; return ok && s != settings.SourceDefault }

	done := map[string]bool{
		"tmdb": configured("tmdb.api_key"),
		"mode": configured("db_trim.enabled") || configured("storage_guard.max_database_size"),
	}

	if s.auth != nil {
		if st, err := s.auth.PublicStatus(ctx); err == nil {
			done["password"] = st.PasswordSet || st.Method == auth.MethodNone
		}
	}

	if s.prowlarr != nil {
		if info, err := s.prowlarr.ConnectionInfo(ctx); err == nil && info.Origin != prowlarr.OriginNone {
			done["prowlarr"] = true

			if reg, err := s.prowlarr.Registered(ctx); err == nil {
				done["arr"] = reg
			}
		}
	}

	for _, step := range Steps {
		switch {
		case done[step]:
			out.Steps[step] = StepDone
		case slices.Contains(skipped, step):
			out.Steps[step] = StepSkipped
		default:
			out.Steps[step] = StepTodo
		}
	}

	return out, nil
}

func (s *Service) skipped(ctx context.Context) ([]string, error) {
	raw, ok, err := s.store.Get(ctx, keySkipped)
	if err != nil || !ok {
		return nil, err
	}

	var list []string

	_ = json.Unmarshal(raw, &list)

	return list, nil
}

var ErrUnknownStep = errors.New("unknown setup step")

// Skip records that the user chose to skip a step (Overview keeps reminding).
func (s *Service) Skip(ctx context.Context, step string) error {
	if !slices.Contains(Steps, step) {
		return ErrUnknownStep
	}

	list, err := s.skipped(ctx)
	if err != nil {
		return err
	}

	if !slices.Contains(list, step) {
		list = append(list, step)
	}

	v, _ := json.Marshal(list)

	return s.store.Put(ctx, keySkipped, v)
}

func (s *Service) Complete(ctx context.Context) error {
	return s.store.Put(ctx, keyCompleted, json.RawMessage(`true`))
}

// TestTMDB checks a key against TMDB without saving it.
func (s *Service) TestTMDB(ctx context.Context, apiKey string) error {
	apiKey = strings.TrimSpace(apiKey)
	if apiKey == "" {
		return errors.New("enter a TMDB API key")
	}

	ctx, cancel := context.WithTimeout(ctx, 20*time.Second)
	defer cancel()

	return s.tmdbTest(ctx, apiKey)
}

type ModeRequest struct {
	// Mode is "recent" (keep a rolling window of DHT torrents) or "keep".
	Mode string `json:"mode"`
	// MaxDatabaseSize, e.g. "100GB"; "0" or "" for no limit.
	MaxDatabaseSize string `json:"maxDatabaseSize"`
	// DHTDays is how long DHT torrents are kept in "recent" mode.
	DHTDays int `json:"dhtDays"`
}

type ModeResult struct {
	RestartRequired []string `json:"restartRequired"`
	// Skipped lists settings left alone because an environment variable sets them.
	Skipped []string `json:"skipped,omitempty"`
}

var ErrBadMode = errors.New("invalid storage mode")

// ApplyMode writes the preset through the settings service in one transaction.
// The values stay editable on the Settings page afterwards.
func (s *Service) ApplyMode(ctx context.Context, req ModeRequest) (ModeResult, error) {
	size := strings.TrimSpace(req.MaxDatabaseSize)
	if size == "" {
		size = "0"
	}

	if _, err := storageguard.ParseLimit(size); err != nil {
		return ModeResult{}, fmt.Errorf("%w: database size %q is not a size like 100GB", ErrBadMode, size)
	}

	set := map[string]interface{}{"storage_guard.max_database_size": size}

	switch req.Mode {
	case "recent":
		days := req.DHTDays
		if days < 1 || days > 3650 {
			return ModeResult{}, fmt.Errorf("%w: keep DHT torrents for 1 to 3650 days", ErrBadMode)
		}

		set["db_trim.enabled"] = true
		set["db_trim.dry_run"] = false
		set["db_trim.protect_prowlarr_sources"] = true
		set["db_trim.protect_imported_sources"] = true
		set["db_trim.sources"] = []map[string]interface{}{
			{"source": "dht", "max_age_days": days, "min_seeds": 1, "ignore_no_seed_data": true},
			{"source": "default", "max_age_days": -1, "min_seeds": -1, "ignore_no_seed_data": true},
		}
		// The first day only logs what would go, so nothing is lost to a misclick.
		set["db_trim.live_after"] = s.now().Add(24 * time.Hour).UTC().Format(time.RFC3339)
	case "keep":
		set["db_trim.enabled"] = false
	default:
		return ModeResult{}, fmt.Errorf("%w: choose recent or keep", ErrBadMode)
	}

	ch := settings.Change{Set: map[string]json.RawMessage{}}

	var res ModeResult

	for p, v := range set {
		if s.settings.IsLocked(p) {
			res.Skipped = append(res.Skipped, p)
			continue
		}

		raw, _ := json.Marshal(v)
		ch.Set[p] = raw
	}

	slices.Sort(res.Skipped)

	changed, err := s.settings.ApplyInternal(ctx, ch)
	if err != nil {
		return res, err
	}

	res.RestartRequired = changed

	return res, nil
}

// gormStore keeps setup state in the settings table.
type gormStore struct{ db lazy.Lazy[*gorm.DB] }

func NewStore(db lazy.Lazy[*gorm.DB]) Store { return gormStore{db: db} }

func (g gormStore) Get(ctx context.Context, key string) (json.RawMessage, bool, error) {
	d, err := g.db.Get()
	if err != nil {
		return nil, false, err
	}

	var rows []string
	if err := d.WithContext(ctx).Raw(`SELECT value::text FROM settings WHERE key = ?`, key).Scan(&rows).Error; err != nil {
		return nil, false, err
	}

	if len(rows) == 0 {
		return nil, false, nil
	}

	return json.RawMessage(rows[0]), true, nil
}

func (g gormStore) Put(ctx context.Context, key string, value json.RawMessage) error {
	d, err := g.db.Get()
	if err != nil {
		return err
	}

	return d.WithContext(ctx).Exec(`INSERT INTO settings (key, value, updated_at) VALUES (?, ?::jsonb, now())
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`, key, string(value)).Error
}
