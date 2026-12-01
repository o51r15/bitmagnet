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
