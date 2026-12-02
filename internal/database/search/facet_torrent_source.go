package search

import (
	"strings"

	"github.com/bitmagnet-io/bitmagnet/internal/database/query"
	"gorm.io/gen"
)

const TorrentSourceFacetKey = "torrent_source"

func TorrentSourceFacet(options ...query.FacetOption) query.Facet {
	return torrentSourceFacet{
		FacetConfig: query.NewFacetConfig(
			append([]query.FacetOption{
				query.FacetHasKey(TorrentSourceFacetKey),
				query.FacetHasLabel("Torrent Source"),
				query.FacetUsesOrLogic(),
			}, options...)...,
		),
	}
}

type torrentSourceFacet struct {
	query.FacetConfig
}

func (torrentSourceFacet) Values(ctx query.FacetContext) (map[string]string, error) {
	q := ctx.Query().TorrentSource

	sources, sourcesErr := q.WithContext(ctx.Context()).Find()
	if sourcesErr != nil {
		return nil, sourcesErr
	}

	values := make(map[string]string, len(sources))
	for _, s := range sources {
		values[s.Key] = s.Name
	}

	return values, nil
}

func (torrentSourceFacet) Criteria(filter query.FacetFilter) []query.Criteria {
	if len(filter) == 0 {
		return []query.Criteria{}
	}

	return []query.Criteria{
		TorrentSourceCriteria(filter.Values()...),
	}
}

// ItemsOnlyCriteria bounds published_at by the oldest and newest torrent of
// the filtered sources (from torrent_source_published, kept by triggers). The
// bound never excludes a match, but it lets a newest-first search start at the
// sources' newest torrent: without it Postgres walks every newer torrent
// (millions of DHT finds for an old import) checking each one's sources. It is
// left out of counts, whose estimates it would shrink.
func (torrentSourceFacet) ItemsOnlyCriteria(filter query.FacetFilter) []query.Criteria {
	if len(filter) == 0 {
		return nil
	}

	return []query.Criteria{publishedBounds(filter.Values())}
}

func TorrentSourceCriteria(keys ...string) query.Criteria {
	return query.GenCriteria(func(ctx query.DBContext) (query.Criteria, error) {
		q := ctx.Query()

		return query.RawCriteria{
			Query: gen.Exists(
				q.TorrentsTorrentSource.Where(
					q.TorrentsTorrentSource.InfoHash.EqCol(q.TorrentContent.InfoHash),
					q.TorrentsTorrentSource.Source.In(keys...),
				),
			),
		}, nil
	})
}

// publishedBounds is "published_at BETWEEN oldest AND newest" over the given
// sources: one indexed min and max per source. If any source has no dates the
// search is left unbounded, so a missing date can only slow a search, never
// hide a torrent. Each side is a single scalar subquery, which Postgres turns
// into an index range on published_at.
func publishedBounds(keys []string) query.Criteria {
	placeholders := strings.TrimSuffix(strings.Repeat("?::text, ", len(keys)), ", ")
	missing := "EXISTS (SELECT 1 FROM unnest(ARRAY[" + placeholders + "]) k(source)" +
		" WHERE NOT EXISTS (SELECT 1 FROM torrent_source_published p WHERE p.source = k.source))"

	side := func(agg, combine, unbounded string) (string, []interface{}) {
		parts := make([]string, 0, len(keys))
		args := make([]interface{}, 0, 2*len(keys))

		for _, k := range keys {
			args = append(args, k)
		}

		for _, k := range keys {
			parts = append(parts, "(SELECT "+agg+"(p.published_at) FROM torrent_source_published p WHERE p.source = ?)")
			args = append(args, k)
		}

		expr := parts[0]
		if len(parts) > 1 {
			expr = combine + "(" + strings.Join(parts, ", ") + ")"
		}

		return "(SELECT CASE WHEN " + missing + " THEN '" + unbounded + "'::timestamptz ELSE " + expr + " END)", args
	}

	low, lowArgs := side("min", "LEAST", "-infinity")
	high, highArgs := side("max", "GREATEST", "infinity")

	return query.RawCriteria{
		Query: "torrent_contents.published_at BETWEEN " + low + " AND " + high,
		Args:  append(lowArgs, highArgs...),
	}
}
