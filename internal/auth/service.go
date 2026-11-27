// Package auth protects the HTTP API with a single local account, a session
// cookie and an API key. With no password set the server stays open, exactly as
// before, so upgrading never locks anyone out.
package auth

import (
	"context"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

const (
	CookieName      = "bm_session"
	SessionLifetime = 30 * 24 * time.Hour
	DefaultUsername = "admin"
	MinPasswordLen  = 8
	maxPasswordLen  = 72 // bcrypt ignores anything longer
	bcryptCost      = 12
)

var (
	ErrInvalidCredentials = errors.New("invalid username or password")
	ErrRateLimited        = errors.New("too many failed attempts; try again in a minute")
	ErrUnauthorized       = errors.New("authentication required")
)

// PasswordError reports a password or username that fails the rules.
type PasswordError struct{ Msg string }

func (e *PasswordError) Error() string { return e.Msg }

type state struct {
	username string
	hash     string
	apiKey   string
	secret   []byte
	// requireTorznab is the effective RequireTorznabKey.
	requireTorznab bool
}

func (s *state) passwordSet() bool { return s.hash != "" }

// sessionKey mixes the password hash into the HMAC key, so changing the password
// invalidates every existing session.
func (s *state) sessionKey() []byte {
	k := make([]byte, 0, len(s.secret)+len(s.hash))
	k = append(k, s.secret...)

	return append(k, s.hash...)
}

type Service struct {
	cfg     Config
	store   store
	mu      sync.Mutex
	current atomic.Pointer[state]
	limiter *limiter
	now     func() time.Time
	cost    int
	// torznabFromDB is true when auth.require_torznab_key came from the
	// built-in default; a settings row then takes effect without a restart.
	torznabFromDB bool
}

// NewService builds the service on the settings table. torznabFromDefault
// reports that auth.require_torznab_key resolved to its built-in default.
func NewService(cfg Config, db lazy.Lazy[*gorm.DB], torznabFromDefault bool) *Service {
	s := newService(cfg, gormStore{db: db})
	s.torznabFromDB = torznabFromDefault

	return s
}

func newService(cfg Config, st store) *Service {
	return &Service{
		cfg:     cfg,
		store:   st,
		limiter: newLimiter(5, time.Minute),
		now:     time.Now,
		cost:    bcryptCost,
	}
}

func (s *Service) Config() Config { return s.cfg }

// disabled reports whether AUTH_METHOD=none switched everything off.
func (s *Service) disabled() bool { return s.cfg.Method == MethodNone }

// state loads the account and secrets once, generating the API key and session
// secret on first use. Failures are not cached so a DB blip heals itself.
func (s *Service) state(ctx context.Context) (*state, error) {
	if st := s.current.Load(); st != nil {
		return st, nil
	}

	s.mu.Lock()
	defer s.mu.Unlock()

	if st := s.current.Load(); st != nil {
		return st, nil
	}

	st, err := s.loadState(ctx)
	if err != nil {
		return nil, err
	}

	s.current.Store(st)

	return st, nil
}

func (s *Service) loadState(ctx context.Context) (*state, error) {
	rows, err := s.store.load(ctx)
	if err != nil {
		return nil, fmt.Errorf("load auth settings: %w", err)
	}

	generated := false

	for _, k := range []string{keyAPIKey, keySessionSecret} {
		if _, ok := rows[k]; ok {
			continue
		}

		v, _ := json.Marshal(randomHex())
		if err := s.store.insertIfAbsent(ctx, k, v); err != nil {
			return nil, fmt.Errorf("store %s: %w", k, err)
		}

		generated = true
	}

	if generated {
		if rows, err = s.store.load(ctx); err != nil {
			return nil, fmt.Errorf("load auth settings: %w", err)
		}
	}

	st := &state{requireTorznab: s.cfg.RequireTorznabKey}

	if raw, ok := rows[keyTorznabConfig]; ok && s.torznabFromDB {
		var v bool
		if err := json.Unmarshal(raw, &v); err == nil {
			st.requireTorznab = v
		}
	}

	if err := json.Unmarshal(rows[keyAPIKey], &st.apiKey); err != nil || st.apiKey == "" {
		return nil, fmt.Errorf("auth.api_key is unreadable: %w", err)
	}

	var secret string
	if err := json.Unmarshal(rows[keySessionSecret], &secret); err != nil || secret == "" {
		return nil, fmt.Errorf("auth.session_secret is unreadable: %w", err)
	}

	st.secret = []byte(secret)

	if raw, ok := rows[keyCredentials]; ok {
		var c credentials
		if err := json.Unmarshal(raw, &c); err != nil {
			return nil, fmt.Errorf("auth.credentials is unreadable: %w", err)
		}

		st.username, st.hash = c.Username, c.Hash
	}

	return st, nil
}

type credentials struct {
	Username string `json:"username"`
	Hash     string `json:"hash"`
}

func randomHex() string {
	b := make([]byte, 32)
	if _, err := rand.Read(b); err != nil {
		panic(err) // crypto/rand never fails on supported platforms
	}

	return hex.EncodeToString(b)
}

func equal(a, b string) bool {
	return subtle.ConstantTimeCompare([]byte(a), []byte(b)) == 1
}

// --- sessions ---

func (s *Service) issueSession(st *state) (string, time.Time) {
	exp := s.now().Add(SessionLifetime)
	payload := st.username + "|" + strconv.FormatInt(exp.Unix(), 10)
	mac := hmac.New(sha256.New, st.sessionKey())
	mac.Write([]byte(payload))

	return base64.RawURLEncoding.EncodeToString([]byte(payload)) + "." +
		base64.RawURLEncoding.EncodeToString(mac.Sum(nil)), exp
}

func (s *Service) validSession(st *state, token string) bool {
	if token == "" || !st.passwordSet() {
		return false
	}

	p, m, ok := strings.Cut(token, ".")
	if !ok {
		return false
	}

	payload, err1 := base64.RawURLEncoding.DecodeString(p)
	sum, err2 := base64.RawURLEncoding.DecodeString(m)

	if err1 != nil || err2 != nil {
		return false
	}

	mac := hmac.New(sha256.New, st.sessionKey())
	mac.Write(payload)

	if !hmac.Equal(sum, mac.Sum(nil)) {
		return false
	}

	user, expStr, ok := strings.Cut(string(payload), "|")
	if !ok || user != st.username {
		return false
	}

	exp, err := strconv.ParseInt(expStr, 10, 64)

	return err == nil && s.now().Unix() < exp
}

// --- account operations ---

// Login checks the credentials and returns a session token.
func (s *Service) Login(ctx context.Context, ip, username, password string) (string, time.Time, error) {
	if !s.limiter.allow(ip, s.now()) {
		return "", time.Time{}, ErrRateLimited
	}

	st, err := s.state(ctx)
	if err != nil {
		return "", time.Time{}, err
	}

	if !st.passwordSet() || !s.checkPassword(st, username, password) {
		s.limiter.fail(ip, s.now())
		return "", time.Time{}, ErrInvalidCredentials
	}

	s.limiter.reset(ip)
	tok, exp := s.issueSession(st)

	return tok, exp, nil
}

func (s *Service) checkPassword(st *state, username, password string) bool {
	userOK := equal(username, st.username)
	// Always run bcrypt so a wrong username costs the same time as a wrong password.
	passOK := bcrypt.CompareHashAndPassword([]byte(st.hash), []byte(password)) == nil

	return userOK && passOK
}

type PasswordChange struct {
	Username        string `json:"username"`
	CurrentPassword string `json:"currentPassword"`
	NewPassword     string `json:"newPassword"`
}

// SetPassword sets the first password (open mode, or AUTH_METHOD=none for a
// forgotten one) or changes it, which needs the current password. It returns a
// fresh session token for the caller; every older session stops working.
func (s *Service) SetPassword(ctx context.Context, ip string, ch PasswordChange) (string, time.Time, error) {
	st, err := s.state(ctx)
	if err != nil {
		return "", time.Time{}, err
	}

	username := strings.TrimSpace(ch.Username)
	if username == "" {
		username = st.username
	}

	if username == "" {
		username = DefaultUsername
	}

	if len(username) > 64 || strings.ContainsAny(username, "|\r\n") {
		return "", time.Time{}, &PasswordError{"username must be 1-64 characters without | or line breaks"}
	}

	if n := len(ch.NewPassword); n < MinPasswordLen || n > maxPasswordLen {
		return "", time.Time{}, &PasswordError{
			fmt.Sprintf("password must be %d-%d characters", MinPasswordLen, maxPasswordLen),
		}
	}

	if st.passwordSet() && !s.disabled() {
		if !s.limiter.allow(ip, s.now()) {
			return "", time.Time{}, ErrRateLimited
		}

		if !s.checkPassword(st, st.username, ch.CurrentPassword) {
			s.limiter.fail(ip, s.now())
			return "", time.Time{}, &PasswordError{"current password is incorrect"}
		}
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(ch.NewPassword), s.cost)
	if err != nil {
		return "", time.Time{}, err
	}

	v, _ := json.Marshal(credentials{Username: username, Hash: string(hash)})

	s.mu.Lock()
	defer s.mu.Unlock()

	if err := s.store.put(ctx, keyCredentials, v); err != nil {
		return "", time.Time{}, err
	}

	next := *s.current.Load() // latest, in case the API key rotated meanwhile
	next.username, next.hash = username, string(hash)
	s.current.Store(&next)

	tok, exp := s.issueSession(&next)

	return tok, exp, nil
}

// PublicStatus is the request-independent part of the status (for setup).
func (s *Service) PublicStatus(ctx context.Context) (Status, error) {
	st, err := s.state(ctx)
	if err != nil {
		return Status{}, err
	}

	return Status{Method: s.cfg.Method, PasswordSet: st.passwordSet()}, nil
}

// APIKey returns the current API key.
func (s *Service) APIKey(ctx context.Context) (string, error) {
	st, err := s.state(ctx)
	if err != nil {
		return "", err
	}

	return st.apiKey, nil
}

// RegenerateAPIKey replaces the API key; anything using the old one stops working.
func (s *Service) RegenerateAPIKey(ctx context.Context) (string, error) {
	if _, err := s.state(ctx); err != nil {
		return "", err
	}

	key := randomHex()
	v, _ := json.Marshal(key)

	s.mu.Lock()
	defer s.mu.Unlock()

	if err := s.store.put(ctx, keyAPIKey, v); err != nil {
		return "", err
	}

	next := *s.current.Load() // latest, in case the password changed meanwhile
	next.apiKey = key
	s.current.Store(&next)

	return key, nil
}

// --- rate limiting ---

type limiter struct {
	mu     sync.Mutex
	max    int
	window time.Duration
	hits   map[string]window
}

type window struct {
	start time.Time
	count int
}

func newLimiter(maxFailures int, w time.Duration) *limiter {
	return &limiter{max: maxFailures, window: w, hits: map[string]window{}}
}

func (l *limiter) allow(ip string, now time.Time) bool {
	l.mu.Lock()
	defer l.mu.Unlock()

	w, ok := l.hits[ip]

	return !ok || now.Sub(w.start) >= l.window || w.count < l.max
}

func (l *limiter) fail(ip string, now time.Time) {
	l.mu.Lock()
	defer l.mu.Unlock()

	// Bound memory: drop expired windows once the map grows.
	if len(l.hits) > 1024 {
		for k, w := range l.hits {
			if now.Sub(w.start) >= l.window {
				delete(l.hits, k)
			}
		}
	}

	w, ok := l.hits[ip]
	if !ok || now.Sub(w.start) >= l.window {
		w = window{start: now}
	}

	w.count++
	l.hits[ip] = w
}

func (l *limiter) reset(ip string) {
	l.mu.Lock()
	defer l.mu.Unlock()
	delete(l.hits, ip)
}
