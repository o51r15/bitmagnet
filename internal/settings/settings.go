// Package settings exposes configuration to the web UI: every visible value
// with the layer it came from, and writes that store values in the database.
package settings

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"slices"
	"sort"
	"strings"
	"sync"

	"github.com/bitmagnet-io/bitmagnet/internal/config"
	"github.com/bitmagnet-io/bitmagnet/internal/config/configresolver"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/worker"
	"github.com/go-playground/validator/v10"
	"gorm.io/gorm"
)

// Source names shown in the UI for the layer a value came from.
const (
	SourceEnv      = "env"
	SourceDatabase = "database"
	SourceYAML     = "config.yml"
	SourceDefault  = "default"
	// SourceCommand: `worker run --keys/--all` chose the workers, so
	// workers.enabled is ignored until the container's command changes.
	SourceCommand = "command"
)

const workersPath = "workers.enabled"

func isCommandLine(path string) bool {
	_, ok := commandLineWorkers(path)

	return ok
}

// commandLineWorkers reports the workers set on the command line, which
// override workers.enabled.
func commandLineWorkers(path string) ([]string, bool) {
	if path != workersPath {
		return nil, false
	}

	return worker.CommandLine()
}

type Field struct {
	Path           string      `json:"path"`
	Section        string      `json:"section"`
	Desc           string      `json:"desc"`
	Type           string      `json:"type"`
	Enum           []string    `json:"enum,omitempty"`
	UI             string      `json:"ui,omitempty"`
	Secret         bool        `json:"secret,omitempty"`
	HasValue       bool        `json:"hasValue"`
	Value          interface{} `json:"value,omitempty"`
	Default        interface{} `json:"default,omitempty"`
	Source         string      `json:"source"`
	Locked         bool        `json:"locked"`
	EnvVar         string      `json:"envVar"`
	RestartPending bool        `json:"restartPending,omitempty"`
	// Live settings apply as soon as they are saved.
	Live bool `json:"live,omitempty"`
}

type Tree struct {
	Fields         []Field  `json:"fields"`
	RestartPending []string `json:"restartPending"`
	YAMLKeyCount   int      `json:"yamlKeyCount"`
}

// Change is a write request: values to store and paths to reset.
type Change struct {
	Set   map[string]json.RawMessage `json:"set"`
	Reset []string                   `json:"reset"`
}

// FieldError explains why one path was rejected.
type FieldError struct {
	Path    string `json:"path"`
	Message string `json:"message"`
}

// ValidationError rejects a whole write; nothing was saved.
type ValidationError struct {
	Locked bool
	Fields []FieldError
}

func (e *ValidationError) Error() string {
	msgs := make([]string, len(e.Fields))
	for i, f := range e.Fields {
		msgs[i] = f.Path + ": " + f.Message
	}

	return strings.Join(msgs, "; ")
}

type Service struct {
	startup   config.ResolvedConfig
	specs     []config.Spec
	resolvers []configresolver.Resolver
	validate  *validator.Validate
	db        lazy.Lazy[*gorm.DB]
	leaves    map[string]config.ResolvedNode

	// Live settings: the latest resolved value per spec and its watchers.
	watchMu sync.Mutex
	current map[string]interface{}
	subs    map[string][]func(interface{})
}

func NewService(
	startup config.ResolvedConfig,
	specs []config.Spec,
	resolvers []configresolver.Resolver,
	validate *validator.Validate,
	db lazy.Lazy[*gorm.DB],
) *Service {
	s := &Service{startup: startup, specs: specs, resolvers: resolvers, validate: validate, db: db,
		leaves: map[string]config.ResolvedNode{}, current: map[string]interface{}{},
		subs: map[string][]func(interface{}){}}

	for k, n := range startup.NodeMap {
		s.current[k] = n.Value
	}

	s.leaves = leavesOf(startup)

	return s
}

// leavesOf maps every leaf setting of a resolved config by its path.
func leavesOf(rc config.ResolvedConfig) map[string]config.ResolvedNode {
	out := map[string]config.ResolvedNode{}

	var walk func(n config.ResolvedNode)
	walk = func(n config.ResolvedNode) {
		if n.IsStruct {
			for _, c := range n.ChildMap {
				walk(c)
			}

			return
		}

		out[n.PathString] = n
	}

	for _, n := range rc.NodeMap {
		walk(n)
	}

	return out
}

// resolve resolves the config exactly as startup would with these stored rows.
func (s *Service) resolve(rows map[string]json.RawMessage) (config.ResolvedConfig, error) {
	dbLayer, err := configresolver.NewDB(rows, s.validate)
	if err != nil {
		return config.ResolvedConfig{}, err
	}

	res, err := config.New(config.Params{
		Specs: s.specs, Resolvers: append(append([]configresolver.Resolver(nil), s.resolvers...), dbLayer), Validate: s.validate,
	})
	if err != nil {
		return config.ResolvedConfig{}, err
	}

	return res.Resolved, nil
}

// currentLeaves is every setting as stored now: what live settings already
// use and what the next start will use. The startup snapshot is only right
// until the first save, so the UI must not read it.
func (s *Service) currentLeaves(rows map[string]json.RawMessage) map[string]config.ResolvedNode {
	rc, err := s.resolve(rows)
	if err != nil {
		return s.leaves // stored rows that no longer resolve: show what is running
	}

	return leavesOf(rc)
}

func sourceName(resolverKey string) string {
	switch resolverKey {
	case "":
		return SourceDefault
	case "env":
		return SourceEnv
	case "database":
		return SourceDatabase
	default:
		return SourceYAML
	}
}

func envVar(path string) string {
	return strings.ToUpper(strings.ReplaceAll(path, ".", "_"))
}

// editable reports whether a path may be written from the UI.
func editable(n config.ResolvedNode) bool {
	return n.Visible() && n.UI != "readonly" && !strings.HasPrefix(n.PathString, "prowlarr.")
}

func (s *Service) storedRows(ctx context.Context) (map[string]json.RawMessage, error) {
	d, err := s.db.Get()
	if err != nil {
		return nil, err
	}

	var rows []struct {
		Key   string
		Value string
	}

	if err := d.WithContext(ctx).Raw(`SELECT key, value::text AS value FROM settings WHERE key LIKE ?`,
		configresolver.DBKeyPrefix+"%").Scan(&rows).Error; err != nil {
		return nil, err
	}

	out := make(map[string]json.RawMessage, len(rows))
	for _, r := range rows {
		out[r.Key] = json.RawMessage(r.Value)
	}

	return out, nil
}

// pendingPaths lists paths whose stored value differs from the one this
// process started with (so a restart would change them).
func pendingPaths(startup, now map[string]json.RawMessage) []string {
	var out []string

	seen := map[string]bool{}

	for k, v := range now {
		seen[k] = true

		if old, ok := startup[k]; !ok || !jsonEqual(old, v) {
			out = append(out, strings.TrimPrefix(k, configresolver.DBKeyPrefix))
		}
	}

	for k := range startup {
		if !seen[k] {
			out = append(out, strings.TrimPrefix(k, configresolver.DBKeyPrefix))
		}
	}

	sort.Strings(out)

	return out
}

func jsonEqual(a, b json.RawMessage) bool {
	var x, y interface{}
	if json.Unmarshal(a, &x) != nil || json.Unmarshal(b, &y) != nil {
		return bytes.Equal(a, b)
	}

	xa, _ := json.Marshal(x)
	ya, _ := json.Marshal(y)

	return bytes.Equal(xa, ya)
}

func (s *Service) Tree(ctx context.Context) (Tree, error) {
	now, err := s.storedRows(ctx)
	if err != nil {
		return Tree{}, err
	}

	pending := s.restartOnly(pendingPaths(s.startup.DBRows, now))
	tree := Tree{RestartPending: pending}

	if tree.RestartPending == nil {
		tree.RestartPending = []string{}
	}

	// Values and sources as stored now, not as they were at startup: after a
	// save the page must show the saved value (live settings already use it,
	// the others are marked RestartPending), or the next save writes back the
	// old one.
	cur := s.currentLeaves(now)

	for _, n := range s.leaves {
		if !n.Visible() || strings.HasPrefix(n.PathString, "prowlarr.") {
			continue
		}

		v := n
		if c, ok := cur[n.PathString]; ok {
			v = c
		}

		f := Field{
			Path:           n.PathString,
			Section:        strings.SplitN(n.PathString, ".", 2)[0],
			Desc:           n.Desc,
			Type:           fieldType(n.Type, n.Enum, n.UI),
			Enum:           n.Enum,
			UI:             n.UI,
			Secret:         n.Secret,
			Source:         sourceName(v.ResolverKey),
			EnvVar:         envVar(n.PathString),
			RestartPending: slices.Contains(pending, n.PathString),
			Live:           n.Live(),
		}
		f.Locked = f.Source == SourceEnv

		if n.Secret {
			f.HasValue = fmt.Sprint(v.Value) != ""
		} else {
			f.HasValue = true
			f.Value = toJSONValue(v.Value)
			f.Default = toJSONValue(n.DefaultValue)
		}

		if keys, ok := commandLineWorkers(n.PathString); ok {
			f.Source, f.Locked, f.Value, f.RestartPending = SourceCommand, true, keys, false
		}

		if f.Source == SourceYAML && editable(n) {
			tree.YAMLKeyCount++
		}

		tree.Fields = append(tree.Fields, f)
	}

	sort.Slice(tree.Fields, func(i, j int) bool { return tree.Fields[i].Path < tree.Fields[j].Path })

	return tree, nil
}

// isClear reports whether a secret's value is {"clear": true}.
func isClear(raw json.RawMessage) bool {
	var v struct {
		Clear bool `json:"clear"`
	}

	return json.Unmarshal(raw, &v) == nil && v.Clear
}

// Apply validates the whole change against the real resolver and stores it in
// one transaction. It returns the paths that need a restart to take effect.
func (s *Service) Apply(ctx context.Context, ch Change) ([]string, error) {
	return s.apply(ctx, ch, false)
}

// ApplyInternal is Apply for bitmagnet's own presets (the setup wizard): it may
// also write hidden settings such as db_trim.live_after. Environment locks and
// read-only settings are still refused.
func (s *Service) ApplyInternal(ctx context.Context, ch Change) ([]string, error) {
	return s.apply(ctx, ch, true)
}

// IsLocked reports whether an environment variable sets path.
func (s *Service) IsLocked(path string) bool {
	n, ok := s.leaves[path]
	_, cmd := commandLineWorkers(path)

	return ok && (n.ResolverKey == "env" || cmd)
}

func (s *Service) apply(ctx context.Context, ch Change, allowHidden bool) ([]string, error) {
	verr := &ValidationError{}
	set := map[string]json.RawMessage{}
	reset := map[string]bool{}

	for _, p := range ch.Reset {
		reset[p] = true
	}

	for p, raw := range ch.Set {
		n, ok := s.leaves[p]
		if ok && n.Secret {
			var str string
			if json.Unmarshal(raw, &str) == nil && str == "" {
				continue // blank secret field: keep the stored value
			}

			if isClear(raw) {
				reset[p] = true
				continue
			}
		}

		set[p] = raw
	}

	check := func(p string) (config.ResolvedNode, bool) {
		n, ok := s.leaves[p]

		switch {
		case !ok:
			verr.Fields = append(verr.Fields, FieldError{p, "unknown setting"})
		case !editable(n) && !(allowHidden && n.UI == "hidden" && !strings.HasPrefix(n.PathString, "prowlarr.")):
			verr.Fields = append(verr.Fields, FieldError{p, "this setting cannot be changed here"})
		case n.ResolverKey == "env":
			verr.Locked = true
			verr.Fields = append(verr.Fields, FieldError{p, "set by the environment variable " + envVar(p)})
		case isCommandLine(p):
			verr.Locked = true
			verr.Fields = append(verr.Fields, FieldError{p,
				"set by the container's command (worker run --keys), which overrides this setting; change the command instead"})
		default:
			return n, true
		}

		return n, false
	}

	for p, raw := range set {
		n, ok := check(p)
		if ok && len(n.Enum) > 0 {
			var str string
			if json.Unmarshal(raw, &str) != nil || !slices.Contains(n.Enum, str) {
				verr.Fields = append(verr.Fields, FieldError{p, "must be one of " + strings.Join(n.Enum, ", ")})
			}
		}
	}

	for p := range reset {
		check(p)
	}

	if len(verr.Fields) > 0 {
		return nil, verr
	}

	now, err := s.storedRows(ctx)
	if err != nil {
		return nil, err
	}

	candidate := make(map[string]json.RawMessage, len(now)+len(set))
	for k, v := range now {
		candidate[k] = v
	}

	for p := range reset {
		delete(candidate, configresolver.DBKeyPrefix+p)
	}

	for p, raw := range set {
		candidate[configresolver.DBKeyPrefix+p] = raw
	}

	// Resolve everything exactly as startup will; any error means the app would not start.
	dbLayer, err := configresolver.NewDB(candidate, s.validate)
	if err != nil {
		return nil, &ValidationError{Fields: []FieldError{{Path: firstPath(set, reset), Message: err.Error()}}}
	}

	resolved, err := config.New(config.Params{
		Specs: s.specs, Resolvers: append(append([]configresolver.Resolver(nil), s.resolvers...), dbLayer), Validate: s.validate,
	})
	if err != nil {
		return nil, &ValidationError{Fields: []FieldError{{Path: firstPath(set, reset), Message: cleanError(err)}}}
	}

	d, err := s.db.Get()
	if err != nil {
		return nil, err
	}

	if err := d.WithContext(ctx).Transaction(func(tx *gorm.DB) error {
		for p := range reset {
			if err := tx.Exec(`DELETE FROM settings WHERE key = ?`, configresolver.DBKeyPrefix+p).Error; err != nil {
				return err
			}
		}

		for p, raw := range set {
			if err := tx.Exec(`INSERT INTO settings (key, value, updated_at) VALUES (?, ?::jsonb, now())
				ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`,
				configresolver.DBKeyPrefix+p, string(raw)).Error; err != nil {
				return err
			}
		}

		return nil
	}); err != nil {
		return nil, err
	}

	changed := make([]string, 0, len(set)+len(reset))
	for p := range set {
		changed = append(changed, p)
	}

	for p := range reset {
		changed = append(changed, p)
	}

	sort.Strings(changed)

	// Live settings take effect now; the rest need a restart.
	s.publish(resolved.Resolved, changed)

	return s.restartOnly(changed), nil
}

// restartOnly drops paths that apply without a restart.
func (s *Service) restartOnly(paths []string) []string {
	out := make([]string, 0, len(paths))

	for _, p := range paths {
		if n, ok := s.leaves[p]; ok && n.Live() {
			continue
		}

		out = append(out, p)
	}

	return out
}

// publish sends the newly resolved value of every spec with a changed live
// setting to that spec's watchers.
func (s *Service) publish(resolved config.ResolvedConfig, changed []string) {
	specs := map[string]bool{}

	for _, p := range changed {
		if n, ok := s.leaves[p]; ok && n.Live() {
			specs[strings.SplitN(p, ".", 2)[0]] = true
		}
	}

	s.watchMu.Lock()
	defer s.watchMu.Unlock()

	for spec := range specs {
		node, ok := resolved.NodeMap[spec]
		if !ok {
			continue
		}

		s.current[spec] = node.Value

		for _, send := range s.subs[spec] {
			send(node.Value)
		}
	}
}

// Watch returns a spec's current value and a channel that receives the new
// value each time one of its live settings is saved. Only the latest value is
// kept if the reader falls behind. T must be the spec's config type.
func Watch[T any](s *Service, specKey string) (T, <-chan T) {
	ch := make(chan T, 1)

	s.watchMu.Lock()
	defer s.watchMu.Unlock()

	cur, _ := s.current[specKey].(T)

	s.subs[specKey] = append(s.subs[specKey], func(v interface{}) {
		typed, ok := v.(T)
		if !ok {
			return
		}

		// Keep only the newest value.
		select {
		case <-ch:
		default:
		}

		ch <- typed
	})

	return cur, ch
}

// ImportYAML stores every editable value that currently comes from config.yml.
func (s *Service) ImportYAML(ctx context.Context) (int, error) {
	set := map[string]json.RawMessage{}

	now, err := s.storedRows(ctx)
	if err != nil {
		return 0, err
	}

	// Judge by what is stored now: a value saved in the UI since startup must
	// not be overwritten by config.yml.
	for p, n := range s.currentLeaves(now) {
		if n.ResolverKey == "" || n.ResolverKey == "env" || n.ResolverKey == "database" || !editable(n) {
			continue
		}

		raw, err := json.Marshal(toJSONValue(n.Value))
		if err != nil {
			return 0, err
		}

		set[p] = raw
	}

	if len(set) == 0 {
		return 0, nil
	}

	if _, err := s.Apply(ctx, Change{Set: set}); err != nil {
		return 0, err
	}

	return len(set), nil
}

func firstPath(set map[string]json.RawMessage, reset map[string]bool) string {
	keys := make([]string, 0, len(set)+len(reset))
	for k := range set {
		keys = append(keys, k)
	}

	for k := range reset {
		keys = append(keys, k)
	}

	sort.Strings(keys)

	if len(keys) == 1 {
		return keys[0]
	}

	return ""
}

func cleanError(err error) string {
	msg := err.Error()

	var verrs validator.ValidationErrors
	if errors.As(err, &verrs) && len(verrs) > 0 {
		return fmt.Sprintf("%s failed the %q rule", strings.ToLower(verrs[0].Field()), verrs[0].Tag())
	}

	return strings.TrimPrefix(msg, "config ")
}
