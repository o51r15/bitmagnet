package auth

import (
	"errors"
	"net"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

const (
	headerAPIKey = "X-Api-Key"
	paramAPIKey  = "apikey"
)

type pathClass int

const (
	classPublic  pathClass = iota // always open
	classTorznab                  // apikey param when RequireTorznabKey
	classKeyOnly                  // API key only (machine endpoints)
	classSession                  // session cookie or API key
)

func classify(path string) pathClass {
	switch {
	case path == "/" || path == "/status" || path == "/favicon.ico",
		path == "/webui" || strings.HasPrefix(path, "/webui/"),
		strings.HasPrefix(path, "/api/auth/"), // handlers check credentials themselves
		// DHT nodes carry their own token, checked by the node API. Sessions,
		// the API key and the local network bypass never open these calls.
		strings.HasPrefix(path, "/api/dht-node/"):
		return classPublic
	case path == "/torznab" || strings.HasPrefix(path, "/torznab/"):
		return classTorznab
	case path == "/metrics" || strings.HasPrefix(path, "/debug/pprof"):
		return classKeyOnly
	default:
		// /api/*, /graphql, /import and anything added later: fail closed.
		return classSession
	}
}

func isCapsRequest(c *gin.Context) bool {
	return strings.EqualFold(c.Query("t"), "caps")
}

func isLocalIP(s string) bool {
	ip := net.ParseIP(s)

	return ip != nil && (ip.IsLoopback() || ip.IsPrivate())
}

// access describes what the current request may do.
type access struct {
	open       bool // no password set, or AUTH_METHOD=none
	bypass     bool // local network bypass applied
	session    bool
	apiKey     bool
	torznabKey bool // apikey query parameter matched
}

func (a access) authenticated() bool { return a.open || a.bypass || a.session || a.apiKey }

func (s *Service) access(c *gin.Context, st *state) access {
	a := access{open: s.disabled() || !st.passwordSet()}
	a.bypass = !a.open && s.cfg.LocalNetworkBypass && isLocalIP(c.ClientIP())

	if tok, err := c.Cookie(CookieName); err == nil {
		a.session = s.validSession(st, tok)
	}

	if k := c.GetHeader(headerAPIKey); k != "" {
		a.apiKey = equal(k, st.apiKey)
	}

	if k := c.Query(paramAPIKey); k != "" {
		a.torznabKey = equal(k, st.apiKey)
	}

	return a
}

// Middleware enforces the access rules. It is installed before every other
// route, so it covers them all regardless of http_server.options order.
func (s *Service) Middleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		path := c.Request.URL.Path
		class := classify(path)

		if s.disabled() || c.Request.Method == http.MethodOptions || class == classPublic {
			c.Next()
			return
		}

		st, err := s.state(c.Request.Context())
		if err != nil {
			// Unknown state: fail closed, but say why.
			c.AbortWithStatusJSON(http.StatusServiceUnavailable, gin.H{"error": "authentication unavailable: " + err.Error()})
			return
		}

		a := s.access(c, st)

		allowed := a.open || a.bypass
		if !allowed {
			switch class {
			case classTorznab:
				// t=caps only describes the feed (title, categories, limits), no
				// torrents. Leaving it open lets bitmagnet recognise its own feed
				// when it is added to Prowlarr, without sending the key anywhere.
				allowed = !st.requireTorznab || a.torznabKey || a.apiKey || isCapsRequest(c)
			case classKeyOnly:
				allowed = a.apiKey || a.torznabKey
			default:
				allowed = a.session || a.apiKey
			}
		}

		if allowed {
			c.Next()
			return
		}

		deny(c, class)
	}
}

func deny(c *gin.Context, class pathClass) {
	switch {
	case class == classTorznab:
		c.Data(http.StatusUnauthorized, "application/xml; charset=utf-8", []byte(
			`<?xml version="1.0" encoding="UTF-8"?>`+"\n"+`<error code="100" description="Incorrect user credentials"/>`))
		c.Abort()
	case class == classKeyOnly:
		c.AbortWithStatus(http.StatusUnauthorized)
	default:
		c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": ErrUnauthorized.Error()})
	}
}

// --- /api/auth ---

type Status struct {
	Method        string `json:"method"`
	PasswordSet   bool   `json:"passwordSet"`
	Authenticated bool   `json:"authenticated"`
	LocalBypass   bool   `json:"localBypass"`
	Username      string `json:"username,omitempty"`
	// TorznabKeyRequired is true when Torznab requests are actually checked.
	TorznabKeyRequired bool `json:"torznabKeyRequired"`
}

// Register adds /api/auth. It is always registered, whatever http_server.options says.
func (s *Service) Register(e *gin.Engine) error {
	g := e.Group("/api/auth")

	g.GET("/status", func(c *gin.Context) {
		st, ok := s.stateOr503(c)
		if !ok {
			return
		}

		a := s.access(c, st)
		out := Status{
			Method:             s.cfg.Method,
			PasswordSet:        st.passwordSet(),
			Authenticated:      a.authenticated(),
			LocalBypass:        a.bypass,
			TorznabKeyRequired: st.passwordSet() && !s.disabled() && st.requireTorznab,
		}

		if a.authenticated() {
			out.Username = st.username
		}

		c.JSON(http.StatusOK, out)
	})

	g.POST("/login", func(c *gin.Context) {
		var body struct {
			Username string `json:"username"`
			Password string `json:"password"`
		}

		c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, 4096)
		if err := c.ShouldBindJSON(&body); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid request body"})
			return
		}

		tok, exp, err := s.Login(c.Request.Context(), c.ClientIP(), body.Username, body.Password)
		if err != nil {
			s.respondErr(c, err)
			return
		}

		setCookie(c, tok, exp)
		c.JSON(http.StatusOK, gin.H{"ok": true})
	})

	g.POST("/logout", func(c *gin.Context) {
		clearCookie(c)
		c.JSON(http.StatusOK, gin.H{"ok": true})
	})

	g.PUT("/password", func(c *gin.Context) {
		st, ok := s.stateOr503(c)
		if !ok {
			return
		}

		// Changing an existing password needs a signed-in caller as well as the
		// current password; a bypassed LAN client counts as signed in.
		if st.passwordSet() && !s.disabled() && !s.access(c, st).authenticated() {
			deny(c, classSession)
			return
		}

		var ch PasswordChange

		c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, 4096)
		if err := c.ShouldBindJSON(&ch); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid request body"})
			return
		}

		tok, exp, err := s.SetPassword(c.Request.Context(), c.ClientIP(), ch)
		if err != nil {
			s.respondErr(c, err)
			return
		}

		setCookie(c, tok, exp)
		c.JSON(http.StatusOK, gin.H{"ok": true})
	})

	g.GET("/apikey", func(c *gin.Context) {
		if !s.requireAuth(c) {
			return
		}

		k, err := s.APIKey(c.Request.Context())
		if err != nil {
			s.respondErr(c, err)
			return
		}

		c.JSON(http.StatusOK, gin.H{"apiKey": k})
	})

	g.POST("/apikey/regenerate", func(c *gin.Context) {
		if !s.requireAuth(c) {
			return
		}

		k, err := s.RegenerateAPIKey(c.Request.Context())
		if err != nil {
			s.respondErr(c, err)
			return
		}

		c.JSON(http.StatusOK, gin.H{"apiKey": k})
	})

	return nil
}

func (s *Service) stateOr503(c *gin.Context) (*state, bool) {
	st, err := s.state(c.Request.Context())
	if err != nil {
		c.JSON(http.StatusServiceUnavailable, gin.H{"error": "authentication unavailable: " + err.Error()})
		return nil, false
	}

	return st, true
}

func (s *Service) requireAuth(c *gin.Context) bool {
	st, ok := s.stateOr503(c)
	if !ok {
		return false
	}

	if !s.access(c, st).authenticated() {
		deny(c, classSession)
		return false
	}

	return true
}

func (s *Service) respondErr(c *gin.Context, err error) {
	var pe *PasswordError

	switch {
	case errors.Is(err, ErrRateLimited):
		c.Header("Retry-After", "60")
		c.JSON(http.StatusTooManyRequests, gin.H{"error": err.Error()})
	case errors.Is(err, ErrInvalidCredentials):
		c.JSON(http.StatusUnauthorized, gin.H{"error": err.Error()})
	case errors.As(err, &pe):
		c.JSON(http.StatusUnprocessableEntity, gin.H{"error": pe.Error()})
	default:
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
	}
}

func setCookie(c *gin.Context, tok string, exp time.Time) {
	http.SetCookie(c.Writer, &http.Cookie{
		Name:     CookieName,
		Value:    tok,
		Path:     "/",
		Expires:  exp,
		MaxAge:   int(time.Until(exp).Seconds()),
		HttpOnly: true,
		Secure:   c.Request.TLS != nil,
		SameSite: http.SameSiteLaxMode,
	})
}

func clearCookie(c *gin.Context) {
	http.SetCookie(c.Writer, &http.Cookie{
		Name:     CookieName,
		Value:    "",
		Path:     "/",
		MaxAge:   -1,
		HttpOnly: true,
		Secure:   c.Request.TLS != nil,
		SameSite: http.SameSiteLaxMode,
	})
}
