package httpserver

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"
)

type testOption struct {
	key   string
	optIn bool
}

func (o testOption) Key() string             { return o.key }
func (o testOption) Apply(*gin.Engine) error { return nil }
func (o testOption) OptIn() bool             { return o.optIn }

func keys(opts []Option) []string {
	out := make([]string, 0, len(opts))
	for _, o := range opts {
		out = append(out, o.Key())
	}

	return out
}

func TestResolveOptionsStarSkipsOptIn(t *testing.T) {
	all := []Option{testOption{key: "webui"}, testOption{key: "pprof", optIn: true}, testOption{key: "cors"}}

	cases := []struct {
		param []string
		want  []string
	}{
		{[]string{"*"}, []string{"cors", "webui"}},
		{[]string{"*", "pprof"}, []string{"cors", "pprof", "webui"}},
		{[]string{"pprof"}, []string{"pprof"}},
		{[]string{"webui"}, []string{"webui"}},
	}
	for _, c := range cases {
		got, err := resolveOptions(c.param, all)
		if err != nil {
			t.Fatalf("%v: %v", c.param, err)
		}

		if g := keys(got); len(g) != len(c.want) || func() bool {
			for i := range g {
				if g[i] != c.want[i] {
					return true
				}
			}

			return false
		}() {
			t.Errorf("%v: got %v, want %v", c.param, g, c.want)
		}
	}

	if _, err := resolveOptions([]string{"nope"}, all); err == nil {
		t.Error("unknown option should error")
	}
}

func TestClientIPIgnoresForwardedForByDefault(t *testing.T) {
	gin.SetMode(gin.TestMode)

	g := gin.New()
	if err := g.SetTrustedProxies(trustedProxies(nil)); err != nil {
		t.Fatal(err)
	}

	var ip string

	g.GET("/", func(c *gin.Context) { ip = c.ClientIP() })

	req := httptest.NewRequest(http.MethodGet, "/", nil)
	req.RemoteAddr = "203.0.113.9:4000"
	req.Header.Set("X-Forwarded-For", "192.168.1.5")
	g.ServeHTTP(httptest.NewRecorder(), req)

	if ip != "203.0.113.9" {
		t.Fatalf("ClientIP = %q, want the socket address", ip)
	}
}
