package metadataagents

import (
	"context"
	"strconv"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/tmdb"
)

// canonical returns the TMDB entry for a movie or show that another agent
// (TVmaze, TheTVDB, ...) found, when TMDB knows it: by the TMDB id the agent
// returned, else through TMDB's lookup by IMDb or TVDB id. Every torrent of a
// title then shares one entry, whichever agent recognised it, instead of the
// same show appearing once under TMDB and once under TVmaze.
//
// The other agent's match is kept as it is when TMDB is off, does not know
// the title, or cannot be reached: identity is a refinement, never a reason
// to lose a match.
func (c *Chain) canonical(ctx context.Context, found model.Content) model.Content {
	if found.Source == model.SourceTmdb || c.tmdb == nil || (c.tmdbOn != nil && !c.tmdbOn()) {
		return found
	}

	if found.Type != model.ContentTypeMovie && found.Type != model.ContentTypeTvShow {
		return found
	}

	client, err := c.tmdb()
	if err != nil || client == nil {
		return found
	}

	ids := map[string]string{}
	for _, a := range found.Attributes {
		if a.Key == "id" && a.Value != "" {
			ids[a.Source] = a.Value
		}
	}

	tmdbID := int64(0)

	if v, ok := ids[model.SourceTmdb]; ok {
		tmdbID, _ = strconv.ParseInt(v, 10, 64)
	}

	for _, src := range []string{model.SourceImdb, model.SourceTvdb} {
		if tmdbID > 0 {
			break
		}

		v, ok := ids[src]
		if !ok {
			continue
		}

		tmdbID = c.tmdbIDFor(ctx, client, model.ContentRef{Type: found.Type, Source: src, ID: v})
	}

	if tmdbID <= 0 {
		return found
	}

	var (
		content model.Content
		derr    error
	)

	if found.Type == model.ContentTypeTvShow {
		d, err := client.TvDetails(ctx, tmdb.TvDetailsRequest{SeriesID: tmdbID, AppendToResponse: []string{"external_ids"}})
		if err != nil {
			return found
		}

		content, derr = tmdb.TvShowDetailsToTvShowModel(d)
	} else {
		d, err := client.MovieDetails(ctx, tmdb.MovieDetailsRequest{ID: tmdbID})
		if err != nil {
			return found
		}

		content, derr = tmdb.MovieDetailsToMovieModel(d)
	}

	if derr != nil || content.ID == "" {
		return found
	}

	// Keep the finding agent's id, so the title can be traced back to it.
	content.Attributes = append(content.Attributes, model.ContentAttribute{Source: found.Source, Key: "id", Value: found.ID})

	return content
}

func (c *Chain) tmdbIDFor(ctx context.Context, client tmdb.Client, ref model.ContentRef) int64 {
	source, id, err := tmdb.ExternalSource(ref)
	if err != nil {
		return 0
	}

	res, err := client.FindByID(ctx, tmdb.FindByIDRequest{ExternalSource: source, ExternalID: id})
	if err != nil {
		return 0
	}

	if ref.Type == model.ContentTypeTvShow && len(res.TvResults) > 0 {
		return res.TvResults[0].ID
	}

	if ref.Type == model.ContentTypeMovie && len(res.MovieResults) > 0 {
		return res.MovieResults[0].ID
	}

	return 0
}
