package system

import (
	"context"
	"net/http"
	"net/http/httptest"
	"testing"

	"go.uber.org/zap"
)

func newTestChecker(t *testing.T, revision, sha string, status int) *updateChecker {
	t.Helper()

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("User-Agent") == "" {
			t.Error("missing User-Agent")
		}

		w.WriteHeader(status)
		_, _ = w.Write([]byte(`{"sha":"` + sha + `"}`))
	}))
	t.Cleanup(srv.Close)

	u := newUpdateChecker(Config{CheckUpdates: true}, revision, zap.NewNop().Sugar())
	u.url = srv.URL

	return u
}

func TestUpdateChecker(t *testing.T) {
	ctx := context.Background()

	t.Run("newer commit", func(t *testing.T) {
		u := newTestChecker(t, "aaaaaaaaaa", "bbbbbbbbbbbb", http.StatusOK)
		u.check(ctx)

		if avail, latest, _ := u.status(); !avail || latest != "bbbbbbbbbbbb" {
			t.Fatalf("want update, got %v %q", avail, latest)
		}
	})

	t.Run("same commit abbreviated", func(t *testing.T) {
		u := newTestChecker(t, "abcdef1", "abcdef1234567890", http.StatusOK)
		u.check(ctx)

		if avail, _, _ := u.status(); avail {
			t.Fatal("want no update")
		}
	})

	t.Run("server error is silent", func(t *testing.T) {
		u := newTestChecker(t, "aaaaaaaaaa", "", http.StatusInternalServerError)
		u.check(ctx)

		if avail, latest, _ := u.status(); avail || latest != "" {
			t.Fatal("want nothing")
		}
	})

	t.Run("no revision never checks", func(t *testing.T) {
		u := newUpdateChecker(Config{CheckUpdates: true}, "", zap.NewNop().Sugar())
		if u.active() {
			t.Fatal("should be inactive")
		}
	})

	t.Run("disabled", func(t *testing.T) {
		u := newUpdateChecker(Config{CheckUpdates: false}, "abcdef1234", zap.NewNop().Sugar())
		if u.active() {
			t.Fatal("should be inactive")
		}
	})
}
