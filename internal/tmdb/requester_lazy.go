package tmdb

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"strconv"
	"sync"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/concurrency"
	"github.com/go-resty/resty/v2"
	"go.uber.org/zap"
	"golang.org/x/sync/semaphore"
	"golang.org/x/time/rate"
)

// TMDB allows roughly 40-50 requests a second and has no daily limit; the
// defaults leave headroom (20 a second, 10 at a time). The shared default key
// is held to 1 a second.
const maxConnections = 10

// retryAfter honours a Retry-After header on 429, else backs off normally.
func retryAfter(_ *resty.Client, r *resty.Response) (time.Duration, error) {
	if r != nil && r.StatusCode() == http.StatusTooManyRequests {
		if s, err := strconv.Atoi(r.Header().Get("Retry-After")); err == nil && s > 0 && s <= 60 {
			return time.Duration(s) * time.Second, nil
		}
	}

	return 0, nil
}

// lazyRetryAfter is how long a failed setup (e.g. a DNS hiccup while the API key is checked)
// is answered from memory before setup is tried again.
const lazyRetryAfter = time.Minute

// requesterLazy defers instantiation of the requester (and possible failure) until the first request is made,
// avoiding failure when the TMDB client is not needed. Only a successful setup is kept: a failed one is
// retried after lazyRetryAfter, so a network blip at startup doesn't disable TMDB until the next restart.
type requesterLazy struct {
	mu        sync.Mutex
	config    Config
	logger    *zap.SugaredLogger
	err       error
	retryAt   time.Time
	requester Requester
}

func (r *requesterLazy) get(ctx context.Context) (Requester, error) {
	r.mu.Lock()
	defer r.mu.Unlock()

	if r.requester != nil {
		return r.requester, nil
	}

	if r.err != nil && time.Now().Before(r.retryAt) {
		return nil, r.err
	}

	requester, err := newRequester(ctx, r.config, r.logger)
	if err != nil {
		if r.err == nil {
			r.logger.Warnw("TMDB setup failed; will try again", "error", err, "retryIn", lazyRetryAfter)
		}

		r.err = err
		r.retryAt = time.Now().Add(lazyRetryAfter)

		return nil, err
	}

	if r.err != nil {
		r.logger.Infow("TMDB setup succeeded after an earlier failure")
	}

	r.requester, r.err = requester, nil

	return requester, nil
}

func (r *requesterLazy) Request(
	ctx context.Context,
	path string,
	queryParams map[string]string,
	result interface{},
) (*resty.Response, error) {
	requester, err := r.get(ctx)
	if err != nil {
		return nil, err
	}

	return requester.Request(ctx, path, queryParams, result)
}

func newRequester(ctx context.Context, config Config, logger *zap.SugaredLogger) (Requester, error) {
	if !config.Enabled {
		return nil, errors.New("TMDB is disabled")
	}

	if config.APIKey == defaultTmdbAPIKey {
		logger.Warnln(
			"you are using the default TMDB api key; TMDB requests will be limited to 1 per second; " +
				"to remove this warning please configure a personal TMDB api key",
		)

		config.RateLimit = time.Second
		config.RateLimitBurst = 8
	}

	r := requesterLogger{
		requester: requesterFailFast{
			requester: requesterSemaphore{
				requester: requesterLimiter{
					requester: requester{
						resty: resty.New().
							SetBaseURL(config.BaseURL).
							SetQueryParam("api_key", config.APIKey).
							SetRetryCount(3).
							SetRetryWaitTime(2 * time.Second).
							SetRetryMaxWaitTime(20 * time.Second).
							// TMDB answers 429 when pushed past its rate limit: wait and retry.
							AddRetryCondition(func(r *resty.Response, _ error) bool {
								return r != nil && r.StatusCode() == http.StatusTooManyRequests
							}).
							SetRetryAfter(retryAfter).
							SetTimeout(10 * time.Second).
							EnableTrace().
							SetLogger(logger),
					},
					limiter: rate.NewLimiter(rate.Every(config.RateLimit), config.RateLimitBurst),
				},
				semaphore: semaphore.NewWeighted(maxConnections),
			},
			isUnauthorized: &concurrency.AtomicValue[bool]{},
		},
		logger: logger,
	}

	err := client{r}.ValidateAPIKey(ctx)
	if errors.Is(err, ErrUnauthorized) {
		if config.APIKey == defaultTmdbAPIKey {
			return r, fmt.Errorf("default api key is invalid: %w", err)
		}

		logger.Errorw("invalid api key, falling back to default", "error", err)

		config.APIKey = defaultTmdbAPIKey

		return newRequester(ctx, config, logger)
	}

	return r, err
}
