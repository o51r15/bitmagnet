package metadataagents

import (
	"context"
	"crypto/sha1"
	"encoding/hex"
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

// absSearcher talks to an Audiobookshelf custom metadata provider:
// GET {base}/search?query=title&author=author -> {"matches": [...]}.
type absSearcher struct {
	base    string
	auth    string // sent as the Authorization header when set
	source  string
	client  *http.Client
	limiter *rate.Limiter
}

func newABSSearcher(row Row) absSearcher {
	rps := row.RatePerSecond
	if rps < 1 {
		rps = 1
	}

	return absSearcher{
		base:    strings.TrimRight(row.URL, "/"),
		auth:    row.Token,
		source:  row.Source,
		client:  &http.Client{Timeout: 30 * time.Second},
		limiter: rate.NewLimiter(rate.Limit(rps), rps),
	}
}

type absSeries struct {
	Series   string `json:"series"`
	Sequence any    `json:"sequence"`
}

type absMatch struct {
	Title         string      `json:"title"`
	Subtitle      string      `json:"subtitle"`
	Author        string      `json:"author"`
	Narrator      string      `json:"narrator"`
	Publisher     string      `json:"publisher"`
	PublishedYear any         `json:"publishedYear"`
	Description   string      `json:"description"`
	ISBN          string      `json:"isbn"`
	ASIN          string      `json:"asin"`
	BookID        any         `json:"bookId"`
	Genres        []string    `json:"genres"`
	Series        []absSeries `json:"series"`
	Language      string      `json:"language"`
	Duration      any         `json:"duration"`
}

// number is the candidate's volume, book or part number: from its title or
// subtitle, else its position in a series; 0 when it has none.
func (m absMatch) number() int {
	if n := volumeNumber(m.Title + " " + m.Subtitle); n > 0 {
		return n
	}

	for _, s := range m.Series {
		var seq string

		switch v := s.Sequence.(type) {
		case string:
			seq = v
		case float64:
			seq = strconv.FormatFloat(v, 'f', -1, 64)
		}

		// "4", "4.5" (a novella between books) -> 4
		if n, err := strconv.Atoi(strings.SplitN(strings.TrimSpace(seq), ".", 2)[0]); err == nil && n > 0 {
			return n
		}
	}

	return 0
}

func (a absSearcher) search(ctx context.Context, q Query, count func()) (model.Content, error) {
	guesses := BookGuesses(q.Name)
	if len(guesses) == 0 && q.Title != "" {
		guesses = []BookGuess{{Title: q.Title, Number: volumeNumber(q.Title)}}
	}

	// At most two requests: the two readings of "A - B".
	for i, g := range guesses {
		if i >= 2 {
			break
		}

		matches, err := a.query(ctx, g, count)
		if err != nil {
			return model.Content{}, err
		}

		min := float64(titlematch.Strictness()) / 100

		for _, m := range matches {
			if bookTitleScore(g.Title, m.Title, m.Subtitle) >= min && AuthorAgrees(g.Author, m.Author) &&
				numbersAgree(g.Number, m.number()) {
				return a.toContent(q.ContentType, m), nil
			}
		}
	}

	return model.Content{}, classification.ErrUnmatched
}

func (a absSearcher) query(ctx context.Context, g BookGuess, count func()) ([]absMatch, error) {
	params := url.Values{"query": {g.Title}}
	if g.Author != "" {
		params.Set("author", g.Author)
	}

	for attempt := 0; ; attempt++ {
		if err := a.limiter.Wait(ctx); err != nil {
			return nil, err
		}

		req, err := http.NewRequestWithContext(ctx, http.MethodGet, a.base+"/search?"+params.Encode(), nil)
		if err != nil {
			return nil, err
		}

		req.Header.Set("Accept", "application/json")

		if a.auth != "" {
			req.Header.Set("Authorization", a.auth)
		}

		if count != nil {
			count()
		}

		res, err := a.client.Do(req)
		if err != nil {
			return nil, err
		}

		body, readErr := io.ReadAll(io.LimitReader(res.Body, 8<<20))
		_ = res.Body.Close()

		if readErr != nil {
			return nil, readErr
		}

		if res.StatusCode == http.StatusTooManyRequests && attempt < 3 {
			wait := 5 * time.Second
			if s, err := strconv.Atoi(res.Header.Get("Retry-After")); err == nil && s > 0 && s <= 60 {
				wait = time.Duration(s) * time.Second
			}

			select {
			case <-ctx.Done():
				return nil, ctx.Err()
			case <-time.After(wait):
			}

			continue
		}

		if res.StatusCode == http.StatusNotFound {
			return nil, nil
		}

		if res.StatusCode < 200 || res.StatusCode > 299 {
			return nil, fmt.Errorf("search: %s", res.Status)
		}

		var out struct {
			Matches *[]absMatch `json:"matches"`
		}

		if err := json.Unmarshal(body, &out); err != nil || out.Matches == nil {
			return nil, ErrBadResponse
		}

		return *out.Matches, nil
	}
}

func anyString(v any) string {
	switch x := v.(type) {
	case nil:
		return ""
	case string:
		return x
	case float64:
		return strconv.FormatFloat(x, 'f', -1, 64)
	default:
		return fmt.Sprint(x)
	}
}

var leadingYear = regexp.MustCompile(`^\d{4}`)

func (a absSearcher) toContent(ct model.ContentType, m absMatch) model.Content {
	id := ""

	switch {
	case m.ISBN != "":
		id = "isbn:" + m.ISBN
	case m.ASIN != "":
		id = "asin:" + m.ASIN
	case anyString(m.BookID) != "":
		id = "id:" + anyString(m.BookID)
	default:
		h := sha1.Sum([]byte(strings.ToLower(m.Title + "|" + m.Author)))
		id = "t:" + hex.EncodeToString(h[:8])
	}

	c := model.Content{Type: ct, Source: a.source, ID: id, Title: m.Title}

	if m.Subtitle != "" {
		c.OriginalTitle = model.NewNullString(m.Title + ": " + m.Subtitle)
	}

	if m.Description != "" {
		c.Overview = model.NewNullString(m.Description)
	}

	if y := leadingYear.FindString(anyString(m.PublishedYear)); y != "" {
		if n, err := strconv.Atoi(y); err == nil && n > 0 {
			c.ReleaseYear = model.Year(n)
		}
	}

	if lang := model.ParseLanguage(m.Language); lang.Valid {
		c.OriginalLanguage = lang
	}

	for _, g := range m.Genres {
		gid := strings.Trim(slugNonWord.ReplaceAllString(strings.ToLower(g), "-"), "-")
		if gid != "" {
			c.Collections = append(c.Collections, model.ContentCollection{Type: "genre", Source: a.source, ID: gid, Name: g})
		}
	}

	attr := func(key, value string) {
		if value = strings.TrimSpace(value); value != "" {
			c.Attributes = append(c.Attributes, model.ContentAttribute{Source: a.source, Key: key, Value: value})
		}
	}

	attr("author", m.Author)
	attr("narrator", m.Narrator)
	attr("publisher", m.Publisher)
	attr("isbn", m.ISBN)
	attr("asin", m.ASIN)

	if len(m.Series) > 0 {
		s := m.Series[0].Series
		if seq := anyString(m.Series[0].Sequence); seq != "" {
			s += " #" + seq
		}

		attr("series", s)
	}

	return c
}

// ProbeABS checks that a server answers searches in the Audiobookshelf
// format and suggests a source key from its address.
func ProbeABS(ctx context.Context, base, auth string) (Manifest, error) {
	a := newABSSearcher(Row{URL: base, Token: auth, RatePerSecond: 5})

	matches, err := a.query(ctx, BookGuess{Title: "The Hobbit", Author: "Tolkien"}, nil)
	if err != nil {
		return Manifest{}, err
	}

	if matches == nil { // 404: no search endpoint here
		return Manifest{}, ErrBadResponse
	}

	m := Manifest{Types: []string{string(model.ContentTypeEbook), string(model.ContentTypeAudiobook)}}

	if u, err := url.Parse(base); err == nil {
		// the last path part that is not a setting such as "language:en"
		parts := strings.Split(strings.Trim(u.Path, "/"), "/")
		for i := len(parts) - 1; i >= 0; i-- {
			if p := parts[i]; p != "" && !strings.Contains(p, ":") && len(p) > 2 {
				m.Source = SourceKey(p)
				break
			}
		}

		if m.Source == "" || m.Source == "abs" {
			host := strings.Split(u.Hostname(), ".")
			if len(host) >= 2 && !isIP(u.Hostname()) {
				m.Source = SourceKey(host[len(host)-2])
			}
		}

		m.Title = m.Source
	}

	return m, nil
}

func isIP(h string) bool {
	return strings.Count(h, ".") == 3 && strings.Trim(h, "0123456789.") == ""
}
