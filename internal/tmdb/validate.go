package tmdb

import (
	"context"
	"time"

	"github.com/go-resty/resty/v2"
)

// ValidateKey checks one API key against TMDB, without the shared-key fallback
// the regular client uses, so a bad key is reported instead of hidden.
func ValidateKey(ctx context.Context, baseURL, apiKey string) error {
	if baseURL == "" {
		baseURL = NewDefaultConfig().BaseURL
	}

	r := requester{
		resty: resty.New().
			SetBaseURL(baseURL).
			SetQueryParam("api_key", apiKey).
			SetTimeout(10 * time.Second),
	}

	return client{r}.ValidateAPIKey(ctx)
}
