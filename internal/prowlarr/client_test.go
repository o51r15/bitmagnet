package prowlarr

import (
	"context"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestClientErrorsAreTyped(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.Header.Get("X-Api-Key") {
		case "good":
			if r.URL.Path == "/api/v1/system/status" {
				_, _ = w.Write([]byte(`{"version":"3.0.1.5752","urlBase":"/prowlarr"}`))
				return
			}
			http.NotFound(w, r)
		case "html":
			_, _ = w.Write([]byte(`<html>login</html>`))
		default:
			w.WriteHeader(http.StatusUnauthorized)
		}
	}))
	defer srv.Close()

	ctx := context.Background()

	st, err := newClient(srv.URL, "good").systemStatus(ctx)
	if err != nil || st.Version != "3.0.1.5752" || st.URLBase != "/prowlarr" {
		t.Fatalf("status: %+v %v", st, err)
	}

	if _, err := newClient(srv.URL, "bad").systemStatus(ctx); !errors.Is(err, ErrUnauthorized) {
		t.Errorf("bad key: %v", err)
	}

	if _, err := newClient(srv.URL, "html").systemStatus(ctx); !errors.Is(err, ErrNotProwlarr) {
		t.Errorf("html page: %v", err)
	}

	if _, err := newClient(srv.URL, "good").getIndexers(ctx); !errors.Is(err, ErrNotProwlarr) {
		t.Errorf("404: %v", err)
	}

	if _, err := newClient("http://127.0.0.1:1", "good").systemStatus(ctx); !errors.Is(err, ErrUnreachable) {
		t.Errorf("unreachable: %v", err)
	}
}

func TestSearchSendsLimit(t *testing.T) {
	var got string

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		got = r.URL.Query().Get("limit")
		_, _ = w.Write([]byte(`[]`))
	}))
	defer srv.Close()

	if _, err := newClient(srv.URL, "k").searchLimit(context.Background(), 1, nil, 25); err != nil || got != "25" {
		t.Fatalf("limit=%q err=%v", got, err)
	}
}

func TestCanonicalURL(t *testing.T) {
	cases := []struct{ base, urlBase, want string }{
		{"http://192.168.1.192:9696", "/prowlarr", "http://192.168.1.192:9696/prowlarr"},
		{"http://192.168.1.192:9696/", "/prowlarr", "http://192.168.1.192:9696/prowlarr"},
		{"http://192.168.1.192:9696/prowlarr/", "/prowlarr", "http://192.168.1.192:9696/prowlarr"},
		{"http://prowlarr:9696", "", "http://prowlarr:9696"},
		{"https://example.com/apps/prowlarr", "prowlarr", "https://example.com/apps/prowlarr"},
	}

	for _, c := range cases {
		if got := canonicalURL(c.base, c.urlBase); got != c.want {
			t.Errorf("canonicalURL(%q,%q) = %q, want %q", c.base, c.urlBase, got, c.want)
		}
	}
}
