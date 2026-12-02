package metadatabacklog

import (
	"context"
	"fmt"
	"strings"

	"github.com/bitmagnet-io/bitmagnet/internal/classifier/parsers"
	"github.com/bitmagnet-io/bitmagnet/internal/metadataagents"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/bitmagnet-io/bitmagnet/internal/titlematch"
)

// TitleKey is the title a torrent will be looked up under: its content type
// and the normalised title parsed from its name (title and author for books).
// The year is left out so a show dated by year ("Colbert 2018", "2019") keeps
// its torrents together.
func TitleKey(contentType, name string) string {
	key := func(s string) string {
		s = titlematch.Normalize(s)
		if len(s) > 200 {
			s = s[:200]
		}

		return contentType + "|" + s
	}

	switch contentType {
	case string(model.ContentTypeEbook), string(model.ContentTypeAudiobook), string(model.ContentTypeComic):
		if g := metadataagents.BookGuesses(name); len(g) > 0 {
			return key(g[0].Title + " " + g[0].Author)
		}
	default:
		title, _, _, _, err := parsers.ParseTitleYearEpisodes(model.NewNullContentType(model.ContentType(contentType)), name)
		if err == nil && strings.TrimSpace(title) != "" {
			return key(title)
		}
	}

	return key(name)
}

// KeyPending fills in title keys for up to n backlog torrents that have none
// yet, oldest first, and returns how many it keyed.
func (s Store) KeyPending(ctx context.Context, n int) (int, error) {
	db, err := s.DB.Get()
	if err != nil {
		return 0, err
	}

	var rows []struct {
		InfoHash    protocol.ID
		ContentType string
		Name        string
	}

	if err := db.WithContext(ctx).Raw(`SELECT b.info_hash, b.content_type, t.name
FROM metadata_backlog b JOIN torrents t ON t.info_hash = b.info_hash
WHERE b.title_key IS NULL
ORDER BY b.added_at
LIMIT ?`, n).Scan(&rows).Error; err != nil {
		return 0, err
	}

	if len(rows) == 0 {
		return 0, nil
	}

	var (
		values strings.Builder
		args   = make([]any, 0, 2*len(rows))
	)

	for i, r := range rows {
		if i > 0 {
			values.WriteString(", ")
		}

		values.WriteString("(?::bytea, ?)")

		args = append(args, r.InfoHash, TitleKey(r.ContentType, r.Name))
	}

	res := db.WithContext(ctx).Exec(fmt.Sprintf(`UPDATE metadata_backlog b SET title_key = v.k
FROM (VALUES %s) AS v(h, k)
WHERE b.info_hash = v.h`, values.String()), args...)

	return int(res.RowsAffected), res.Error
}

// SizeGroups records how many backlog torrents share each title, for up to n
// titles not sized yet (new titles, or titles that gained a torrent), and
// returns how many titles it sized. The size is a snapshot used for ordering:
// a group that shrinks as its torrents match keeps its place.
func (s Store) SizeGroups(ctx context.Context, n int) (int, error) {
	db, err := s.DB.Get()
	if err != nil {
		return 0, err
	}

	var keys []string
	if err := db.WithContext(ctx).Raw(`SELECT DISTINCT title_key FROM metadata_backlog
WHERE group_size IS NULL AND title_key IS NOT NULL
LIMIT ?`, n).Scan(&keys).Error; err != nil {
		return 0, err
	}

	if len(keys) == 0 {
		return 0, nil
	}

	err = db.WithContext(ctx).Exec(`UPDATE metadata_backlog b SET group_size = g.n
FROM (SELECT title_key, count(*) AS n FROM metadata_backlog WHERE title_key IN ? GROUP BY title_key) g
WHERE b.title_key = g.title_key`, keys).Error

	return len(keys), err
}

// TypeCount is the backlog of one content type: torrents waiting and their
// distinct titles, torrents parked as no_match, and unmatched torrents not in
// the backlog yet.
type TypeCount struct {
	Type      string `json:"type"`
	Waiting   int64  `json:"waiting"`
	Titles    int64  `json:"titles"`
	NoMatch   int64  `json:"noMatch"`
	NotQueued int64  `json:"notQueued"`
}

// CountsByType counts the backlog of each of the given types, in that order,
// including types with nothing in it.
func (s Store) CountsByType(ctx context.Context, types []string) ([]TypeCount, error) {
	out := make([]TypeCount, 0, len(types))
	if len(types) == 0 {
		return out, nil
	}

	db, err := s.DB.Get()
	if err != nil {
		return nil, err
	}

	var held []TypeCount
	if err := db.WithContext(ctx).Raw(`SELECT content_type AS type,
  count(*) FILTER (WHERE state = 'waiting') AS waiting,
  count(DISTINCT title_key) FILTER (WHERE state = 'waiting') AS titles,
  count(*) FILTER (WHERE state = 'no_match') AS no_match
FROM metadata_backlog WHERE content_type IN ?
GROUP BY content_type`, types).Scan(&held).Error; err != nil {
		return nil, err
	}

	var loose []struct {
		Type string
		N    int64
	}
	if err := db.WithContext(ctx).Raw(`SELECT c.content_type AS type, count(DISTINCT c.info_hash) AS n`+
		unmatchedSQL+notQueuedSQL+`
GROUP BY c.content_type`, types).Scan(&loose).Error; err != nil {
		return nil, err
	}

	for _, t := range types {
		tc := TypeCount{Type: t}
		for _, h := range held {
			if h.Type == t {
				tc.Waiting, tc.Titles, tc.NoMatch = h.Waiting, h.Titles, h.NoMatch
			}
		}
		for _, l := range loose {
			if l.Type == t {
				tc.NotQueued = l.N
			}
		}
		out = append(out, tc)
	}

	return out, nil
}
