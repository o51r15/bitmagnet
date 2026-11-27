package prowlarr

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"time"
)

// Registering bitmagnet as an indexer in Prowlarr. We use Prowlarr's
// "Generic Torznab" template, not the Cardigann "BitMagnet (Local DHT)"
// definition: the latter has no API key field (it breaks as soon as Torznab
// requires the key) and only offers fixed base URLs.

var (
	ErrNoTemplate           = errors.New("prowlarr has no Generic Torznab template")
	ErrNoAppProfile         = errors.New("prowlarr has no sync profile")
	ErrBitmagnetUnreachable = errors.New("prowlarr could not reach bitmagnet at that address")
	ErrBitmagnetKeyRejected = errors.New("bitmagnet rejected the API key prowlarr sent")
)

const genericTorznab = "Generic Torznab"

// RegisterRequest says where Prowlarr should find bitmagnet.
type RegisterRequest struct {
	// BitmagnetURL is the address Prowlarr uses to reach bitmagnet, e.g.
	// http://192.168.1.192:3333 — not necessarily the browser's address.
	BitmagnetURL string `json:"bitmagnetUrl"`
	// Name for the indexer in Prowlarr (default "bitmagnet").
	Name string `json:"name"`
	// APIKey is bitmagnet's own API key; filled in by the HTTP handler.
	APIKey string `json:"-"`
}

type RegisterResult struct {
	ID      int    `json:"id"`
	Name    string `json:"name"`
	Updated bool   `json:"updated"` // an existing indexer at the same address was updated
	BaseURL string `json:"baseUrl"`
	// Paused: saved disabled because bitmagnet has nothing searchable yet;
	// bitmagnet switches it on once Prowlarr's test search succeeds.
	Paused bool `json:"paused"`
}

// send performs a JSON request and returns the status and body.
func (c *prowlarrClient) send(ctx context.Context, method, path string, body interface{}) (int, []byte, error) {
	var rd io.Reader

	if body != nil {
		b, err := json.Marshal(body)
		if err != nil {
			return 0, nil, err
		}

		rd = bytes.NewReader(b)
	}

	req, err := http.NewRequestWithContext(ctx, method, c.baseURL+"/api/v1/"+path, rd)
	if err != nil {
		return 0, nil, err
	}

	req.Header.Set("X-Api-Key", c.apiKey)

	if body != nil {
		req.Header.Set("Content-Type", "application/json")
	}

	resp, err := c.httpClient.Do(req)
	if err != nil {
		if ctx.Err() != nil {
			return 0, nil, err
		}

		return 0, nil, fmt.Errorf("%w: %v", ErrUnreachable, err)
	}
	defer resp.Body.Close()

	out, err := io.ReadAll(io.LimitReader(resp.Body, 32<<20))
	if err != nil {
		return resp.StatusCode, nil, err
	}

	if resp.StatusCode == http.StatusUnauthorized || resp.StatusCode == http.StatusForbidden {
		return resp.StatusCode, out, fmt.Errorf("%w (status %d)", ErrUnauthorized, resp.StatusCode)
	}

	return resp.StatusCode, out, nil
}

type jsonObject = map[string]interface{}

func setField(obj jsonObject, name string, value interface{}) bool {
	fields, _ := obj["fields"].([]interface{})
	for _, f := range fields {
		if m, ok := f.(map[string]interface{}); ok && m["name"] == name {
			m["value"] = value
			return true
		}
	}

	return false
}

func fieldString(obj jsonObject, name string) string {
	fields, _ := obj["fields"].([]interface{})
	for _, f := range fields {
		if m, ok := f.(map[string]interface{}); ok && m["name"] == name {
			s, _ := m["value"].(string)
			return s
		}
	}

	return ""
}

func normalizeBase(u string) string {
	return strings.ToLower(strings.TrimRight(strings.TrimSpace(u), "/"))
}

// register adds bitmagnet to Prowlarr, or updates the indexer that already
// points at the same address. Prowlarr tests the indexer on save by calling
// bitmagnet's caps endpoint, which proves the reverse path works.
func register(ctx context.Context, cl *prowlarrClient, req RegisterRequest) (RegisterResult, error) {
	u, err := url.Parse(strings.TrimSpace(req.BitmagnetURL))
	if err != nil || (u.Scheme != "http" && u.Scheme != "https") || u.Host == "" {
		return RegisterResult{}, errors.New("enter bitmagnet's address as Prowlarr sees it, e.g. http://192.168.1.10:3333")
	}

	base := strings.TrimRight(u.String(), "/") + "/torznab"
	name := strings.TrimSpace(req.Name)

	if name == "" {
		name = "bitmagnet"
	}

	// Existing indexer at the same address? Update it instead of adding a duplicate.
	status, body, err := cl.send(ctx, http.MethodGet, "indexer", nil)
	if err != nil {
		return RegisterResult{}, err
	}

	if status != http.StatusOK {
		return RegisterResult{}, fmt.Errorf("prowlarr: listing indexers returned status %d", status)
	}

	var existing []jsonObject
	if err := json.Unmarshal(body, &existing); err != nil {
		return RegisterResult{}, fmt.Errorf("prowlarr: unexpected indexer list: %w", err)
	}

	for _, ix := range existing {
		if ix["implementation"] == "Torznab" && normalizeBase(fieldString(ix, "baseUrl")) == normalizeBase(base) {
			setField(ix, "apiPath", "/api")
			setField(ix, "apiKey", req.APIKey)
			ix["enable"] = true

			id := intOf(ix["id"])

			res, err := saveIndexer(ctx, cl, http.MethodPut, "indexer/"+strconv.Itoa(id), ix)
			if err != nil {
				return RegisterResult{}, err
			}

			res.Updated, res.BaseURL = true, base

			return res, nil
		}
	}

	tmpl, err := genericTemplate(ctx, cl)
	if err != nil {
		return RegisterResult{}, err
	}

	profileID, err := firstAppProfile(ctx, cl)
	if err != nil {
		return RegisterResult{}, err
	}

	tmpl["name"] = name
	tmpl["enable"] = true
	tmpl["appProfileId"] = profileID
	tmpl["privacy"] = "public"
	delete(tmpl, "id")

	setField(tmpl, "baseUrl", base)
	setField(tmpl, "apiPath", "/api")
	setField(tmpl, "apiKey", req.APIKey)

	res, err := saveIndexer(ctx, cl, http.MethodPost, "indexer", tmpl)
	if err != nil {
		return RegisterResult{}, err
	}

	res.BaseURL = base

	return res, nil
}

func genericTemplate(ctx context.Context, cl *prowlarrClient) (jsonObject, error) {
	status, body, err := cl.send(ctx, http.MethodGet, "indexer/schema", nil)
	if err != nil {
		return nil, err
	}

	if status != http.StatusOK {
		return nil, fmt.Errorf("prowlarr: indexer templates returned status %d", status)
	}

	var schema []jsonObject
	if err := json.Unmarshal(body, &schema); err != nil {
		return nil, fmt.Errorf("prowlarr: unexpected indexer templates: %w", err)
	}

	var fallback jsonObject

	for _, t := range schema {
		if t["implementation"] != "Torznab" {
			continue
		}

		if t["name"] == genericTorznab {
			return t, nil
		}

		if fallback == nil && fieldString(t, "baseUrl") == "" {
			fallback = t
		}
	}

	if fallback != nil {
		return fallback, nil
	}

	return nil, ErrNoTemplate
}

func firstAppProfile(ctx context.Context, cl *prowlarrClient) (int, error) {
	status, body, err := cl.send(ctx, http.MethodGet, "appprofile", nil)
	if err != nil {
		return 0, err
	}

	var profiles []struct {
		ID int `json:"id"`
	}

	if status != http.StatusOK || json.Unmarshal(body, &profiles) != nil || len(profiles) == 0 {
		return 0, ErrNoAppProfile
	}

	return profiles[0].ID, nil
}

type validationFailure struct {
	PropertyName string `json:"propertyName"`
	ErrorMessage string `json:"errorMessage"`
}

// errOnlyNoResults: Prowlarr reached bitmagnet and the key worked, but its
// test search found nothing, which is normal for a brand-new install. Prowlarr
// treats that as an error (forceSave does not skip it), but does not test
// disabled indexers, so such an indexer is saved paused.
var errOnlyNoResults = errors.New("prowlarr's test search returned no results")

// saveIndexer saves the indexer; when the only objection is an empty test
// search it saves it disabled and reports Paused.
func saveIndexer(ctx context.Context, cl *prowlarrClient, method, path string, obj jsonObject) (RegisterResult, error) {
	res, err := saveIndexerOnce(ctx, cl, method, path, obj)
	if !errors.Is(err, errOnlyNoResults) {
		return res, err
	}

	obj["enable"] = false

	res, err = saveIndexerOnce(ctx, cl, method, path, obj)
	res.Paused = err == nil

	return res, err
}

// enableIndexer switches a paused indexer on. Prowlarr tests it while saving;
// errOnlyNoResults means "still nothing to find, try later".
func enableIndexer(ctx context.Context, cl *prowlarrClient, id int) (exists bool, err error) {
	status, body, err := cl.send(ctx, http.MethodGet, "indexer/"+strconv.Itoa(id), nil)
	if err != nil {
		return true, err
	}

	if status == http.StatusNotFound {
		return false, nil
	}

	var obj jsonObject
	if status != http.StatusOK || json.Unmarshal(body, &obj) != nil {
		return true, fmt.Errorf("prowlarr: reading indexer %d returned status %d", id, status)
	}

	if obj["enable"] == true {
		return true, nil
	}

	obj["enable"] = true
	_, err = saveIndexerOnce(ctx, cl, http.MethodPut, "indexer/"+strconv.Itoa(id), obj)

	return true, err
}

func saveIndexerOnce(ctx context.Context, cl *prowlarrClient, method, path string, obj jsonObject) (RegisterResult, error) {
	// Prowlarr calls bitmagnet while saving; give it time.
	ctx, cancel := context.WithTimeout(ctx, 60*time.Second)
	defer cancel()

	status, body, err := cl.send(ctx, method, path, obj)
	if err != nil {
		return RegisterResult{}, err
	}

	if status == http.StatusOK || status == http.StatusCreated || status == http.StatusAccepted {
		var saved struct {
			ID   int    `json:"id"`
			Name string `json:"name"`
		}

		if err := json.Unmarshal(body, &saved); err != nil || saved.ID == 0 {
			return RegisterResult{}, fmt.Errorf("prowlarr saved the indexer but returned no ID")
		}

		return RegisterResult{ID: saved.ID, Name: saved.Name}, nil
	}

	return RegisterResult{}, explainSaveError(status, body)
}

// explainSaveError turns Prowlarr's validation output into a plain message.
func explainSaveError(status int, body []byte) error {
	var failures []validationFailure

	_ = json.Unmarshal(body, &failures)

	msgs := make([]string, 0, len(failures))
	for _, f := range failures {
		msgs = append(msgs, f.ErrorMessage)
	}

	all := strings.ToLower(strings.Join(msgs, " "))

	onlyNoResults := len(msgs) > 0
	for _, m := range msgs {
		if !strings.Contains(strings.ToLower(m), "no results were returned") {
			onlyNoResults = false
		}
	}

	switch {
	case onlyNoResults:
		return fmt.Errorf("%w: %s", errOnlyNoResults, strings.Join(msgs, "; "))
	case strings.Contains(all, "unauthorized") || strings.Contains(all, "api key") ||
		strings.Contains(all, "apikey") || strings.Contains(all, "credentials"):
		return fmt.Errorf("%w: %s", ErrBitmagnetKeyRejected, strings.Join(msgs, "; "))
	case strings.Contains(all, "connect") || strings.Contains(all, "timed out") ||
		strings.Contains(all, "no such host") || strings.Contains(all, "refused"):
		return fmt.Errorf("%w: %s", ErrBitmagnetUnreachable, strings.Join(msgs, "; "))
	case len(msgs) > 0:
		return fmt.Errorf("prowlarr refused the indexer: %s", strings.Join(msgs, "; "))
	default:
		return fmt.Errorf("prowlarr refused the indexer (status %d)", status)
	}
}

func intOf(v interface{}) int {
	switch n := v.(type) {
	case float64:
		return int(n)
	case int:
		return n
	default:
		return 0
	}
}

// Register adds or updates bitmagnet in the connected Prowlarr and remembers
// the indexer so it is never crawled as a source.
func (c *crawler) Register(ctx context.Context, req RegisterRequest) (RegisterResult, error) {
	cl, _, err := c.liveClient(ctx)
	if err != nil {
		return RegisterResult{}, err
	}

	res, err := register(ctx, cl, req)
	if err != nil {
		return RegisterResult{}, err
	}

	c.self.known.add(res.ID)

	if err := c.store.AddSelfIndexerID(ctx, res.ID); err != nil {
		c.logger.Warnw("prowlarr: registered but could not record the indexer id", "id", res.ID, "error", err)
	}

	if res.Paused {
		if err := c.store.SetPendingEnable(ctx, res.ID, true); err != nil {
			c.logger.Warnw("prowlarr: could not record the paused indexer", "id", res.ID, "error", err)
		}

		c.logger.Infow("prowlarr: bitmagnet added to Prowlarr paused until it has searchable torrents", "id", res.ID)
	}

	c.rec.Kick()

	return res, nil
}

// Registered reports whether an indexer bitmagnet registered still exists in Prowlarr.
func (c *crawler) Registered(ctx context.Context) (bool, error) {
	ids, err := c.store.SelfIndexerIDs(ctx)
	if err != nil || len(ids) == 0 {
		return false, err
	}

	cl, _, err := c.liveClient(ctx)
	if err != nil {
		return false, err
	}

	live, err := cl.getIndexers(ctx)
	if err != nil {
		return false, err
	}

	want := map[int]bool{}
	for _, id := range ids {
		want[id] = true
	}

	for _, idx := range live {
		if want[idx.ID] {
			return true, nil
		}
	}

	return false, nil
}

// enablePendingLoop switches on indexers bitmagnet registered paused, once
// Prowlarr's test search finds something. Indexers disabled by the user are
// never touched: only IDs recorded at registration are tried.
func (c *crawler) enablePendingLoop(ctx context.Context, every time.Duration) {
	t := time.NewTicker(every)
	defer t.Stop()

	for {
		select {
		case <-ctx.Done():
			return
		case <-t.C:
			c.enablePending(ctx)
		}
	}
}

func (c *crawler) enablePending(ctx context.Context) {
	ids, err := c.store.PendingEnable(ctx)
	if err != nil || len(ids) == 0 {
		return
	}

	cl, _, err := c.liveClient(ctx)
	if err != nil {
		return
	}

	for _, id := range ids {
		exists, err := enableIndexer(ctx, cl, id)

		switch {
		case !exists:
			_ = c.store.SetPendingEnable(ctx, id, false)
		case err == nil:
			_ = c.store.SetPendingEnable(ctx, id, false)
			c.logger.Infow("prowlarr: bitmagnet indexer switched on in Prowlarr", "id", id)
		case errors.Is(err, errOnlyNoResults):
			// nothing searchable yet; try again next tick
		default:
			c.logger.Warnw("prowlarr: could not switch on the bitmagnet indexer", "id", id, "error", err)
		}
	}
}
