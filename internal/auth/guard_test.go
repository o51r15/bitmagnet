package auth

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/bcrypt"
)

type memStore struct {
	mu   sync.Mutex
	rows map[string]json.RawMessage
	err  error
}

func newMemStore() *memStore { return &memStore{rows: map[string]json.RawMessage{}} }

func (m *memStore) load(context.Context) (map[string]json.RawMessage, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.err != nil {
		return nil, m.err
	}

	out := make(map[string]json.RawMessage, len(m.rows))
	for k, v := range m.rows {
		out[k] = v
	}

	return out, nil
}

func (m *memStore) insertIfAbsent(_ context.Context, key string, value json.RawMessage) error {
	m.mu.Lock()
	defer m.mu.Unlock()

	if _, ok := m.rows[key]; !ok {
		m.rows[key] = value
	}

	return nil
}

func (m *memStore) put(_ context.Context, key string, value json.RawMessage) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.rows[key] = value

	return nil
}

const testPassword = "correct horse"

type fixture struct {
	svc    *Service
	engine *gin.Engine
	apiKey string
	cookie string
}

func newFixture(t *testing.T, cfg Config, withPassword bool) *fixture {
	t.Helper()
	gin.SetMode(gin.TestMode)

	svc := newService(cfg, newMemStore())
	svc.cost = bcrypt.MinCost

	f := &fixture{svc: svc}

	if withPassword {
		tok, _, err := svc.SetPassword(context.Background(), "10.0.0.1", PasswordChange{NewPassword: testPassword})
		if err != nil {
			t.Fatal(err)
		}

		f.cookie = tok
	}

	k, err := svc.APIKey(context.Background())
	if err != nil {
		t.Fatal(err)
	}

	f.apiKey = k

	g := gin.New()
	if err := g.SetTrustedProxies(nil); err != nil {
		t.Fatal(err)
	}

	g.Use(svc.Middleware())

	if err := svc.Register(g); err != nil {
		t.Fatal(err)
	}

	ok := func(c *gin.Context) { c.String(http.StatusOK, "ok") }
	for _, p := range []string{"/", "/status", "/webui/main.js", "/graphql", "/api/settings", "/import",
		"/metrics", "/debug/pprof/", "/torznab/api", "/api/new-thing"} {
		g.Any(p, ok)
	}

	f.engine = g

	return f
}

type cred int

const (
	credNone cred = iota
	credCookie
	credHeader
	credParam
	credBadKey
)

func (f *fixture) do(method, path string, c cred, remote string) *httptest.ResponseRecorder {
	if c == credParam || c == credBadKey {
		k := f.apiKey
		if c == credBadKey {
			k = "wrong"
		}

		sep := "?"
		if strings.Contains(path, "?") {
			sep = "&"
		}

		path += sep + "apikey=" + k
	}

	req := httptest.NewRequest(method, path, nil)
	req.RemoteAddr = remote + ":5555"

	switch c {
	case credCookie:
		req.AddCookie(&http.Cookie{Name: CookieName, Value: f.cookie})
	case credHeader:
		req.Header.Set(headerAPIKey, f.apiKey)
	}

	w := httptest.NewRecorder()
	f.engine.ServeHTTP(w, req)

	return w
}

const (
	remoteIP = "203.0.113.7" // public
	lanIP    = "192.168.1.50"
)

func TestAccessMatrix(t *testing.T) {
	type tc struct {
		path   string
		method string
		cred   cred
		want   int
	}

	protected := []tc{
		{"/", "GET", credNone, 200},
		{"/status", "GET", credNone, 200},
		{"/webui/main.js", "GET", credNone, 200},
		{"/api/auth/status", "GET", credNone, 200},
		{"/graphql", "OPTIONS", credNone, 200},
		{"/graphql", "POST", credNone, 401},
		{"/graphql", "POST", credCookie, 200},
		{"/graphql", "POST", credHeader, 200},
		{"/graphql", "POST", credParam, 401}, // query keys are for torznab/metrics only
		{"/api/settings", "GET", credNone, 401},
		{"/api/settings", "GET", credCookie, 200},
		{"/api/new-thing", "GET", credNone, 401}, // unknown paths fail closed
		{"/import", "POST", credNone, 401},
		{"/import", "POST", credHeader, 200},
		{"/metrics", "GET", credNone, 401},
		{"/metrics", "GET", credCookie, 401},
		{"/metrics", "GET", credHeader, 200},
		{"/metrics", "GET", credParam, 200},
		{"/debug/pprof/", "GET", credNone, 401},
		// caps only describes the feed; open so bitmagnet can recognise its own feed in Prowlarr.
		{"/torznab/api?t=caps", "GET", credNone, 200},
		{"/torznab/api?t=CAPS", "GET", credNone, 200},
		{"/torznab/api?t=caps", "GET", credBadKey, 200},
		{"/torznab/api?t=caps", "GET", credParam, 200},
		{"/torznab/api?t=search&q=x", "GET", credNone, 401},
		{"/torznab/api?t=search&q=x", "GET", credBadKey, 401},
		{"/torznab/api?t=search&q=x", "GET", credParam, 200},
		{"/torznab/api?t=search&q=x", "GET", credHeader, 200},
		{"/torznab/api?t=tvsearch&q=caps", "GET", credNone, 401},
		{"/torznab/api", "GET", credNone, 401},
		{"/api/auth/apikey", "GET", credNone, 401},
		{"/api/auth/apikey", "GET", credCookie, 200},
	}

	t.Run("password set", func(t *testing.T) {
		f := newFixture(t, NewDefaultConfig(), true)
		for _, c := range protected {
			if got := f.do(c.method, c.path, c.cred, remoteIP).Code; got != c.want {
				t.Errorf("%s %s cred=%d: got %d, want %d", c.method, c.path, c.cred, got, c.want)
			}
		}
	})

	t.Run("open mode (no password) allows everything", func(t *testing.T) {
		f := newFixture(t, NewDefaultConfig(), false)
		for _, c := range protected {
			if got := f.do(c.method, c.path, credNone, remoteIP).Code; got != 200 {
				t.Errorf("%s %s: got %d, want 200", c.method, c.path, got)
			}
		}
	})

	t.Run("method none allows everything", func(t *testing.T) {
		cfg := NewDefaultConfig()
		cfg.Method = MethodNone

		f := newFixture(t, cfg, true)
		for _, c := range protected {
			if got := f.do(c.method, c.path, credNone, remoteIP).Code; got != 200 {
				t.Errorf("%s %s: got %d, want 200", c.method, c.path, got)
			}
		}
	})

	t.Run("local bypass", func(t *testing.T) {
		cfg := NewDefaultConfig()
		cfg.LocalNetworkBypass = true

		f := newFixture(t, cfg, true)
		for _, ip := range []string{lanIP, "127.0.0.1", "10.1.2.3", "172.20.0.4"} {
			if got := f.do("GET", "/api/settings", credNone, ip).Code; got != 200 {
				t.Errorf("%s: got %d, want 200", ip, got)
			}
		}

		if got := f.do("GET", "/api/settings", credNone, remoteIP).Code; got != 401 {
			t.Errorf("public IP with bypass on: got %d, want 401", got)
		}
	})

	t.Run("forwarded-for cannot fake a LAN address", func(t *testing.T) {
		cfg := NewDefaultConfig()
		cfg.LocalNetworkBypass = true

		f := newFixture(t, cfg, true)
		req := httptest.NewRequest("GET", "/api/settings", nil)
		req.RemoteAddr = remoteIP + ":1"
		req.Header.Set("X-Forwarded-For", lanIP)

		w := httptest.NewRecorder()
		f.engine.ServeHTTP(w, req)

		if w.Code != 401 {
			t.Errorf("got %d, want 401", w.Code)
		}
	})

	t.Run("torznab enforcement off (upgraded install)", func(t *testing.T) {
		cfg := NewDefaultConfig()
		cfg.RequireTorznabKey = false

		f := newFixture(t, cfg, true)
		if got := f.do("GET", "/torznab/api?t=search", credNone, remoteIP).Code; got != 200 {
			t.Errorf("got %d, want 200", got)
		}

		if got := f.do("GET", "/api/settings", credNone, remoteIP).Code; got != 401 {
			t.Errorf("rest of the API must stay protected: got %d", got)
		}
	})
}

func TestDenyBodies(t *testing.T) {
	f := newFixture(t, NewDefaultConfig(), true)

	w := f.do("GET", "/torznab/api?t=search", credNone, remoteIP)
	if !strings.Contains(w.Header().Get("Content-Type"), "xml") || !strings.Contains(w.Body.String(), `code="100"`) {
		t.Errorf("torznab deny should be Torznab XML, got %q %q", w.Header().Get("Content-Type"), w.Body.String())
	}

	w = f.do("POST", "/graphql", credNone, remoteIP)
	if !strings.Contains(w.Header().Get("Content-Type"), "json") {
		t.Errorf("graphql deny should be JSON, got %q", w.Header().Get("Content-Type"))
	}
}

func TestSessions(t *testing.T) {
	f := newFixture(t, NewDefaultConfig(), true)
	st, _ := f.svc.state(context.Background())

	if !f.svc.validSession(st, f.cookie) {
		t.Fatal("fresh session should be valid")
	}

	for _, bad := range []string{"", "garbage", f.cookie + "x", "eA." + strings.SplitN(f.cookie, ".", 2)[1]} {
		if f.svc.validSession(st, bad) {
			t.Errorf("token %q should be rejected", bad)
		}
	}

	real := f.svc.now
	f.svc.now = func() time.Time { return real().Add(SessionLifetime + time.Minute) }

	if f.svc.validSession(st, f.cookie) {
		t.Error("expired session accepted")
	}

	f.svc.now = real

	// Changing the password logs out every existing session.
	if _, _, err := f.svc.SetPassword(context.Background(), "10.0.0.1", PasswordChange{
		CurrentPassword: testPassword, NewPassword: "another password",
	}); err != nil {
		t.Fatal(err)
	}

	st2, _ := f.svc.state(context.Background())
	if f.svc.validSession(st2, f.cookie) {
		t.Error("old session survived a password change")
	}
}

func TestLoginAndRateLimit(t *testing.T) {
	f := newFixture(t, NewDefaultConfig(), true)
	ctx := context.Background()

	if _, _, err := f.svc.Login(ctx, "1.1.1.1", DefaultUsername, testPassword); err != nil {
		t.Fatalf("good login: %v", err)
	}

	if _, _, err := f.svc.Login(ctx, "1.1.1.1", "someone", testPassword); !errors.Is(err, ErrInvalidCredentials) {
		t.Fatalf("wrong user: %v", err)
	}

	for i := 0; i < 4; i++ {
		_, _, _ = f.svc.Login(ctx, "2.2.2.2", DefaultUsername, "nope")
	}

	if _, _, err := f.svc.Login(ctx, "2.2.2.2", DefaultUsername, "nope"); !errors.Is(err, ErrInvalidCredentials) {
		t.Fatalf("5th failure should still be checked: %v", err)
	}

	if _, _, err := f.svc.Login(ctx, "2.2.2.2", DefaultUsername, testPassword); !errors.Is(err, ErrRateLimited) {
		t.Fatalf("6th attempt should be rate limited even with the right password: %v", err)
	}

	if _, _, err := f.svc.Login(ctx, "3.3.3.3", DefaultUsername, testPassword); err != nil {
		t.Fatalf("other IPs are unaffected: %v", err)
	}

	real := f.svc.now
	f.svc.now = func() time.Time { return real().Add(61 * time.Second) }

	if _, _, err := f.svc.Login(ctx, "2.2.2.2", DefaultUsername, testPassword); err != nil {
		t.Fatalf("limit should clear after a minute: %v", err)
	}
}

func TestPasswordRules(t *testing.T) {
	ctx := context.Background()
	f := newFixture(t, NewDefaultConfig(), false)

	var pe *PasswordError
	if _, _, err := f.svc.SetPassword(ctx, "x", PasswordChange{NewPassword: "short"}); !errors.As(err, &pe) {
		t.Errorf("short password: %v", err)
	}

	if _, _, err := f.svc.SetPassword(ctx, "x", PasswordChange{Username: "a|b", NewPassword: testPassword}); !errors.As(err, &pe) {
		t.Errorf("bad username: %v", err)
	}

	if _, _, err := f.svc.SetPassword(ctx, "x", PasswordChange{Username: "michael", NewPassword: testPassword}); err != nil {
		t.Fatalf("first password: %v", err)
	}

	if _, _, err := f.svc.SetPassword(ctx, "x", PasswordChange{NewPassword: "a new password"}); !errors.As(err, &pe) {
		t.Errorf("change without current password should fail: %v", err)
	}

	if _, _, err := f.svc.Login(ctx, "y", "michael", testPassword); err != nil {
		t.Errorf("username should be kept: %v", err)
	}
}

func TestPasswordEndpointNeedsSessionOnceSet(t *testing.T) {
	f := newFixture(t, NewDefaultConfig(), true)
	body := `{"currentPassword":"` + testPassword + `","newPassword":"brand new pass"}`

	req := httptest.NewRequest("PUT", "/api/auth/password", strings.NewReader(body))
	req.RemoteAddr = remoteIP + ":1"
	req.Header.Set("Content-Type", "application/json")

	w := httptest.NewRecorder()
	f.engine.ServeHTTP(w, req)

	if w.Code != 401 {
		t.Fatalf("anonymous password change: got %d, want 401", w.Code)
	}

	req = httptest.NewRequest("PUT", "/api/auth/password", strings.NewReader(body))
	req.RemoteAddr = remoteIP + ":1"
	req.Header.Set("Content-Type", "application/json")
	req.AddCookie(&http.Cookie{Name: CookieName, Value: f.cookie})

	w = httptest.NewRecorder()
	f.engine.ServeHTTP(w, req)

	if w.Code != 200 || !strings.Contains(w.Header().Get("Set-Cookie"), CookieName+"=") {
		t.Fatalf("signed-in change: got %d, cookie %q", w.Code, w.Header().Get("Set-Cookie"))
	}

	if c := w.Header().Get("Set-Cookie"); !strings.Contains(c, "HttpOnly") || !strings.Contains(c, "SameSite=Lax") {
		t.Errorf("cookie flags missing: %q", c)
	}
}

func TestSecretsGeneratedOnceAndDBErrorsFailClosed(t *testing.T) {
	ms := newMemStore()
	s1 := newService(NewDefaultConfig(), ms)
	s2 := newService(NewDefaultConfig(), ms)

	k1, err := s1.APIKey(context.Background())
	if err != nil {
		t.Fatal(err)
	}

	k2, _ := s2.APIKey(context.Background())
	if k1 != k2 || len(k1) != 64 {
		t.Fatalf("both processes should share one 32-byte key: %q %q", k1, k2)
	}

	bad := newMemStore()
	bad.err = errors.New("db down")
	s3 := newService(NewDefaultConfig(), bad)

	gin.SetMode(gin.TestMode)

	g := gin.New()
	g.Use(s3.Middleware())
	g.GET("/api/x", func(c *gin.Context) { c.Status(200) })
	g.GET("/status", func(c *gin.Context) { c.Status(200) })

	for path, want := range map[string]int{"/api/x": 503, "/status": 200} {
		w := httptest.NewRecorder()
		g.ServeHTTP(w, httptest.NewRequest("GET", path, nil))

		if w.Code != want {
			t.Errorf("%s with DB down: got %d, want %d", path, w.Code, want)
		}
	}

	// Recovers once the DB is back.
	bad.err = nil

	if _, err := s3.APIKey(context.Background()); err != nil {
		t.Errorf("should recover after DB returns: %v", err)
	}
}

// On the first boot after an upgrade the 00029 row appears after config was
// resolved; the service must honour it when the config value is only the default.
func TestTorznabRowWrittenAfterBoot(t *testing.T) {
	for _, tc := range []struct {
		fromDefault bool
		want        int
	}{
		{fromDefault: true, want: 200},  // follows the migration's false
		{fromDefault: false, want: 401}, // env/yaml/boot-time value wins
	} {
		ms := newMemStore()
		ms.rows[keyTorznabConfig] = json.RawMessage(`false`)

		svc := newService(NewDefaultConfig(), ms)
		svc.cost = bcrypt.MinCost
		svc.torznabFromDB = tc.fromDefault

		if _, _, err := svc.SetPassword(context.Background(), "x", PasswordChange{NewPassword: testPassword}); err != nil {
			t.Fatal(err)
		}

		gin.SetMode(gin.TestMode)

		g := gin.New()
		g.Use(svc.Middleware())
		g.GET("/torznab/api", func(c *gin.Context) { c.Status(200) })

		w := httptest.NewRecorder()
		g.ServeHTTP(w, httptest.NewRequest("GET", "/torznab/api?t=search", nil))

		if w.Code != tc.want {
			t.Errorf("fromDefault=%v: got %d, want %d", tc.fromDefault, w.Code, tc.want)
		}
	}
}
