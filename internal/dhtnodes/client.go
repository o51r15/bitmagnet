package dhtnodes

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"
	"time"
)

// Client calls the main's node API.
type Client struct {
	base  string
	token string
	http  *http.Client
}

// StatusError is a non-2xx reply from the main.
type StatusError struct {
	Status  int
	Message string
}

func (e *StatusError) Error() string {
	return fmt.Sprintf("main replied %d: %s", e.Status, e.Message)
}

// Fatal reports replies that retrying will not fix: a bad or revoked token,
// or a version mismatch.
func (e *StatusError) Fatal() bool {
	return e.Status == http.StatusUnauthorized || e.Status == http.StatusConflict
}

// IsFatal reports whether err is a StatusError that retrying will not fix.
func IsFatal(err error) bool {
	var se *StatusError
	return errors.As(err, &se) && se.Fatal()
}

func NewClient(mainURL, token string) (*Client, error) {
	u, err := url.Parse(strings.TrimRight(strings.TrimSpace(mainURL), "/"))
	if err != nil || (u.Scheme != "http" && u.Scheme != "https") || u.Host == "" {
		return nil, fmt.Errorf("MAIN_URL must be an http(s) address such as http://192.168.1.10:3333, got %q", mainURL)
	}

	token = strings.TrimSpace(token)
	if !strings.HasPrefix(token, TokenPrefix) {
		return nil, errors.New("NODE_TOKEN is missing or is not a node token (they start with " + TokenPrefix + ")")
	}

	return &Client{
		base:  u.String() + APIPrefix,
		token: token,
		http:  &http.Client{Timeout: 60 * time.Second},
	}, nil
}

func (c *Client) call(ctx context.Context, path string, in, out any) error {
	body, err := json.Marshal(in)
	if err != nil {
		return err
	}

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, c.base+path, bytes.NewReader(body))
	if err != nil {
		return err
	}

	req.Header.Set("Authorization", "Bearer "+c.token)
	req.Header.Set("Content-Type", "application/json")

	res, err := c.http.Do(req)
	if err != nil {
		return err
	}
	defer res.Body.Close()

	data, err := io.ReadAll(io.LimitReader(res.Body, 8<<20))
	if err != nil {
		return err
	}

	if res.StatusCode >= 300 {
		var e ErrorResponse
		if json.Unmarshal(data, &e) != nil || e.Error == "" {
			e.Error = http.StatusText(res.StatusCode)
		}

		return &StatusError{Status: res.StatusCode, Message: e.Error}
	}

	if out == nil || len(data) == 0 {
		return nil
	}

	return json.Unmarshal(data, out)
}

func (c *Client) Hello(ctx context.Context, version string) (HelloResponse, error) {
	var out HelloResponse
	err := c.call(ctx, "/hello", HelloRequest{Version: version, Protocol: ProtocolVersion}, &out)

	return out, err
}

func (c *Client) Heartbeat(ctx context.Context, version string, s Stats) (Settings, error) {
	var out HeartbeatResponse
	err := c.call(ctx, "/heartbeat", HeartbeatRequest{Version: version, Stats: s}, &out)

	return out.Settings, err
}

func (c *Client) Triage(ctx context.Context, req TriageRequest) (TriageResponse, error) {
	var out TriageResponse
	err := c.call(ctx, "/triage", req, &out)

	return out, err
}

func (c *Client) Torrents(ctx context.Context, req TorrentsRequest) (TorrentsResponse, error) {
	var out TorrentsResponse
	err := c.call(ctx, "/torrents", req, &out)

	return out, err
}

func (c *Client) Scrapes(ctx context.Context, req ScrapesRequest) (ScrapesResponse, error) {
	var out ScrapesResponse
	err := c.call(ctx, "/scrapes", req, &out)

	return out, err
}

func (c *Client) Block(ctx context.Context, req BlockRequest) error {
	return c.call(ctx, "/block", req, nil)
}
