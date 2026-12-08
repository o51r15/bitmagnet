package tmdb

import (
	"context"
	"testing"
	"time"

	"go.uber.org/zap"
)

// A failed setup must not be kept forever: it is answered from memory until retryAt, then tried again.
func TestRequesterLazyRetriesFailedSetup(t *testing.T) {
	t.Parallel()

	r := &requesterLazy{config: Config{Enabled: false}, logger: zap.NewNop().Sugar()}

	if _, err := r.Request(context.Background(), "/x", nil, nil); err == nil {
		t.Fatal("expected an error while TMDB is disabled")
	}

	firstRetryAt := r.retryAt
	if !firstRetryAt.After(time.Now()) {
		t.Fatal("expected a retry time in the future")
	}

	// Within the retry window the stored error is returned without a new attempt.
	if _, err := r.Request(context.Background(), "/x", nil, nil); err == nil || !r.retryAt.Equal(firstRetryAt) {
		t.Fatal("expected the stored error without a new attempt")
	}

	// Once the window has passed, setup is attempted again.
	r.retryAt = time.Now().Add(-time.Second)

	if _, err := r.Request(context.Background(), "/x", nil, nil); err == nil {
		t.Fatal("expected an error while TMDB is disabled")
	}

	if !r.retryAt.After(time.Now()) {
		t.Fatal("expected a new attempt to set a new retry time")
	}
}
