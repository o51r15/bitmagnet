package system

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
	"sync"
	"time"

	"go.uber.org/zap"
)

// Config holds the System page's own settings.
type Config struct {
	CheckUpdates bool `desc:"Check GitHub once a day for a newer bitmagnet image (only the latest commit hash is fetched)"`
}

func NewDefaultConfig() Config {
	return Config{CheckUpdates: true}
}

const (
	updateRepo     = "o51r15/bitmagnet"
	updateBranch   = "main"
	updateEvery    = 24 * time.Hour
	updateTimeout  = 15 * time.Second
	minRevisionLen = 7
)

// updateChecker compares the running build's commit with the latest commit on
// GitHub. It never blocks the app and fails silently when offline.
type updateChecker struct {
	enabled  bool
	revision string
	url      string
	client   *http.Client
	logger   *zap.SugaredLogger

	mu        sync.RWMutex
	latest    string
	checkedAt time.Time
}

func newUpdateChecker(cfg Config, revision string, logger *zap.SugaredLogger) *updateChecker {
	return &updateChecker{
		enabled:  cfg.CheckUpdates,
		revision: strings.TrimSpace(revision),
		url:      fmt.Sprintf("https://api.github.com/repos/%s/commits/%s", updateRepo, updateBranch),
		client:   &http.Client{Timeout: updateTimeout},
		logger:   logger,
	}
}

// active reports whether checking makes sense for this build.
func (u *updateChecker) active() bool {
	return u.enabled && len(u.revision) >= minRevisionLen
}

// run checks now and then once a day until ctx ends.
func (u *updateChecker) run(ctx context.Context) {
	if !u.active() {
		return
	}

	for {
		u.check(ctx)

		select {
		case <-ctx.Done():
			return
		case <-time.After(updateEvery):
		}
	}
}

func (u *updateChecker) check(ctx context.Context) {
	ctx, cancel := context.WithTimeout(ctx, updateTimeout)
	defer cancel()

	req, err := http.NewRequestWithContext(ctx, http.MethodGet, u.url, nil)
	if err != nil {
		return
	}

	req.Header.Set("Accept", "application/vnd.github+json")
	req.Header.Set("User-Agent", "bitmagnet-update-check")

	resp, err := u.client.Do(req)
	if err != nil {
		u.logger.Debugw("update check: GitHub unreachable", "error", err)
		return
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		u.logger.Debugw("update check: unexpected status", "status", resp.StatusCode)
		return
	}

	var body struct {
		SHA string `json:"sha"`
	}

	if err := json.NewDecoder(resp.Body).Decode(&body); err != nil || len(body.SHA) < minRevisionLen {
		return
	}

	u.mu.Lock()
	u.latest = body.SHA
	u.checkedAt = time.Now()
	u.mu.Unlock()
}

// status returns whether a newer image exists and the latest commit seen.
func (u *updateChecker) status() (bool, string, time.Time) {
	u.mu.RLock()
	defer u.mu.RUnlock()

	if !u.active() || u.latest == "" {
		return false, u.latest, u.checkedAt
	}

	return !sameCommit(u.revision, u.latest), u.latest, u.checkedAt
}

// sameCommit compares full or abbreviated commit hashes.
func sameCommit(a, b string) bool {
	a, b = strings.ToLower(a), strings.ToLower(b)
	return strings.HasPrefix(a, b) || strings.HasPrefix(b, a)
}
