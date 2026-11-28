package metadataagents

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/classifier/classification"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/titlematch"
	"golang.org/x/time/rate"
)

// Plex metadata provider types.
const (
	plexTypeMovie = 1
	plexTypeShow  = 2
)

type plexSearcher struct {
	trust   bool
	base    string
	token   string
	source  string
	client  *http.Client
	limiter *rate.Limiter
}

func newPlexSearcher(row Row) plexSearcher {
	rps := row.RatePerSecond
	if rps < 1 {
		rps = 1
	}

	return plexSearcher{
		trust:   row.TrustScore,
		base:    strings.TrimRight(row.URL, "/"),
		token:   row.Token,
		source:  row.Source,
		client:  &http.Client{Timeout: 20 * time.Second},
		limiter: rate.NewLimiter(rate.Limit(rps), rps),
	}
}

type plexTag struct {
	Tag string `json:"tag"`
}

type plexGUID struct {
	ID string `json:"id"`
}

type plexMetadata struct {
	RatingKey             string     `json:"ratingKey"`
	Score                 float64    `json:"score"`
	GUID                  string     `json:"guid"`
	Type                  string     `json:"type"`
	Title                 string     `json:"title"`
	OriginalTitle         string     `json:"originalTitle"`
	Year                  int        `json:"year"`
	Summary               string     `json:"summary"`
	OriginallyAvailableAt string     `json:"originallyAvailableAt"`
	Duration              int64      `json:"duration"`
	Rating                float32    `json:"rating"`
	AudienceRating        float32    `json:"audienceRating"`
	Genre                 []plexTag  `json:"Genre"`
	Guids                 []plexGUID `json:"Guid"`
}

type plexContainer struct {
	MediaContainer struct {
		Metadata []plexMetadata `json:"Metadata"`
	} `json:"MediaContainer"`
}

// ErrBadResponse means the server answered, but not in the Plex provider format.
var ErrBadResponse = fmt.Errorf("the server did not answer in the Plex metadata provider format")

// do sends one request, waiting for the agent's rate limit and backing off
// when the server says it is busy.
func (p plexSearcher) do(ctx context.Context, method, path string, body any, count func(), out any) (int, error) {
	var payload []byte

	if body != nil {
		b, err := json.Marshal(body)
		if err != nil {
			return 0, err
		}

		payload = b
	}

	for attempt := 0; ; attempt++ {
		if err := p.limiter.Wait(ctx); err != nil {
			return 0, err
		}

		req, err := http.NewRequestWithContext(ctx, method, p.base+path, bytes.NewReader(payload))
		if err != nil {
			return 0, err
		}

		req.Header.Set("Accept", "application/json")

		if payload != nil {
			req.Header.Set("Content-Type", "application/json")
		}

		if p.token != "" {
			req.Header.Set("X-Plex-Token", p.token)
		}

		if count != nil {
			count()
		}

		res, err := p.client.Do(req)
		if err != nil {
			return 0, err
		}

		data, readErr := io.ReadAll(io.LimitReader(res.Body, 8<<20))
		_ = res.Body.Close()

		if readErr != nil {
			return res.StatusCode, readErr
		}

		if res.StatusCode == http.StatusTooManyRequests && attempt < 3 {
			wait := 5 * time.Second
			if s, err := strconv.Atoi(res.Header.Get("Retry-After")); err == nil && s > 0 {
				wait = time.Duration(s) * time.Second
			}

			if wait > time.Minute {
				wait = time.Minute
			}

			select {
			case <-ctx.Done():
				return 0, ctx.Err()
			case <-time.After(wait):
			}

			continue
		}

		if res.StatusCode == http.StatusNotFound {
			return res.StatusCode, nil
		}

		if res.StatusCode < 200 || res.StatusCode > 299 {
			return res.StatusCode, fmt.Errorf("%s %s: %s", method, path, res.Status)
		}

		if out != nil {
			if err := json.Unmarshal(data, out); err != nil {
				return res.StatusCode, ErrBadResponse
			}
		}

		return res.StatusCode, nil
	}
}

func (p plexSearcher) search(ctx context.Context, q Query, count func()) (model.Content, error) {
	ptype, rule := plexTypeMovie, titlematch.YearWithinOne
	if q.Kind == KindShow {
		ptype, rule = plexTypeShow, titlematch.YearIgnored
	}

	body := map[string]any{"type": ptype, "title": q.Title}
	if !q.Year.IsNil() {
		body["year"] = int(q.Year)
	}

	var matches plexContainer

	status, err := p.do(ctx, http.MethodPost, "/library/metadata/matches", body, count, &matches)
	if err != nil {
		return model.Content{}, err
	}

	if status == http.StatusNotFound {
		return model.Content{}, classification.ErrUnmatched
	}

	found := matches.MediaContainer.Metadata
	candidates := make([]titlematch.Candidate, len(found))

	for i, m := range found {
		candidates[i] = titlematch.Candidate{
			Titles: []string{m.Title, m.OriginalTitle},
			Year:   model.Year(m.Year),
		}
	}

	i, ok := titlematch.Best(q.Title, q.Year, rule, candidates)
	if p.trust {
		i, ok = trustedMatch(q.Title, found)
	}

	if !ok || found[i].RatingKey == "" {
		return model.Content{}, classification.ErrUnmatched
	}

	best := found[i]

	var details plexContainer

	status, err = p.do(ctx, http.MethodGet, "/library/metadata/"+url.PathEscape(best.RatingKey), nil, count, &details)
	if err != nil {
		return model.Content{}, err
	}

	if status != http.StatusNotFound && len(details.MediaContainer.Metadata) > 0 {
		best = details.MediaContainer.Metadata[0]
		if best.RatingKey == "" {
			best.RatingKey = found[i].RatingKey
		}
	}

	return p.toContent(q.ContentType, best), nil
}

// minTrustedScore is the provider score (0-100) a trusted match needs.
const minTrustedScore = 90

// trustedMatch takes the provider's own best match when it is confident and
// enough words of its title appear in the torrent name. The word check stops
// a confident match that shares only a first name or the site name.
func trustedMatch(query string, found []plexMetadata) (int, bool) {
	squashed := strings.ReplaceAll(titlematch.Normalize(query), " ", "")

	for i, m := range found {
		if m.Score < minTrustedScore {
			continue
		}

		shared, words := 0, 0

		for _, w := range strings.Fields(titlematch.Normalize(m.Title)) {
			if len(w) < 3 {
				continue
			}

			words++

			if strings.Contains(squashed, w) {
				shared++
			}
		}

		// Three shared words, or two that make up at least half the title:
		// two shared words of a long title are usually just the site name.
		if shared >= 3 || (shared == 2 && shared*2 >= words) {
			return i, true
		}
	}

	return -1, false
}

var slugNonWord = regexp.MustCompile(`[^a-z0-9]+`)

// externalSources are the id schemes a Plex guid can carry that bitmagnet
// already knows about.
var externalSources = map[string]string{"imdb": model.SourceImdb, "tmdb": model.SourceTmdb, "tvdb": model.SourceTvdb}

func (p plexSearcher) toContent(ct model.ContentType, m plexMetadata) model.Content {
	c := model.Content{
		Type:   ct,
		Source: p.source,
		ID:     m.RatingKey,
		Title:  m.Title,
	}

	if m.OriginalTitle != "" && m.OriginalTitle != m.Title {
		c.OriginalTitle = model.NewNullString(m.OriginalTitle)
	}

	if m.Summary != "" {
		c.Overview = model.NewNullString(m.Summary)
	}

	if m.OriginallyAvailableAt != "" {
		if d, err := model.NewDateFromIsoString(m.OriginallyAvailableAt); err == nil {
			c.ReleaseDate = d
			c.ReleaseYear = d.Year
		}
	}

	if c.ReleaseYear.IsNil() && m.Year > 0 {
		c.ReleaseYear = model.Year(m.Year)
	}

	if m.Duration > 0 && m.Duration/60000 < 65536 {
		c.Runtime = model.NewNullUint16(uint16(m.Duration / 60000))
	}

	if r := m.AudienceRating; r > 0 {
		c.VoteAverage = model.NewNullFloat32(r)
	} else if m.Rating > 0 {
		c.VoteAverage = model.NewNullFloat32(m.Rating)
	}

	for _, g := range m.Genre {
		id := strings.Trim(slugNonWord.ReplaceAllString(strings.ToLower(g.Tag), "-"), "-")
		if id == "" {
			continue
		}

		c.Collections = append(c.Collections, model.ContentCollection{
			Type: "genre", Source: p.source, ID: id, Name: g.Tag,
		})
	}

	seen := map[string]bool{}

	for _, g := range m.Guids {
		scheme, value, ok := strings.Cut(g.ID, "://")
		src, known := externalSources[scheme]

		if !ok || !known || value == "" || src == p.source || seen[src] {
			continue
		}

		seen[src] = true
		c.Attributes = append(c.Attributes, model.ContentAttribute{Source: src, Key: "id", Value: value})
	}

	return c
}

// Manifest is what a Plex metadata provider says about itself.
type Manifest struct {
	Identifier string   `json:"identifier"`
	Title      string   `json:"title"`
	Types      []string `json:"types"`  // content types it can answer for
	Source     string   `json:"source"` // suggested source key
}

// ReadManifest asks a provider for its identity and supported types.
func ReadManifest(ctx context.Context, base, token string) (Manifest, error) {
	p := newPlexSearcher(Row{URL: base, Token: token, RatePerSecond: 5})

	var raw struct {
		MediaProvider struct {
			Identifier string `json:"identifier"`
			Title      string `json:"title"`
			Types      []struct {
				Type int `json:"type"`
			} `json:"Types"`
		} `json:"MediaProvider"`
	}

	status, err := p.do(ctx, http.MethodGet, "", nil, nil, &raw)
	if err != nil {
		return Manifest{}, err
	}

	if status == http.StatusNotFound || raw.MediaProvider.Identifier == "" {
		return Manifest{}, ErrBadResponse
	}

	m := Manifest{Identifier: raw.MediaProvider.Identifier, Title: raw.MediaProvider.Title}

	for _, t := range raw.MediaProvider.Types {
		switch t.Type {
		case plexTypeMovie:
			m.Types = append(m.Types, string(model.ContentTypeMovie))
		case plexTypeShow:
			m.Types = append(m.Types, string(model.ContentTypeTvShow))
		}
	}

	// tv.plex.agents.custom.theporndb.scenes -> theporndb_scenes
	key := strings.TrimPrefix(m.Identifier, "tv.plex.agents.custom.")
	if key == m.Identifier {
		parts := strings.Split(key, ".")
		key = parts[len(parts)-1]
	}

	m.Source = SourceKey(key)

	return m, nil
}

var sourceKeyChars = regexp.MustCompile(`[^a-z0-9_]+`)

// SourceKey cleans a user-given source key.
func SourceKey(s string) string {
	return strings.Trim(sourceKeyChars.ReplaceAllString(strings.ToLower(s), "_"), "_")
}
