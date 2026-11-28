package metadataagents

import (
	"context"
	"errors"

	"github.com/bitmagnet-io/bitmagnet/internal/classifier/classification"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/titlematch"
	"github.com/bitmagnet-io/bitmagnet/internal/tmdb"
)

// TMDBSearchMovie finds a movie on TMDB and returns its full details.
func TMDBSearchMovie(ctx context.Context, c tmdb.Client, title string, year model.Year) (model.Content, error) {
	req := tmdb.SearchMovieRequest{Query: title, IncludeAdult: true}
	if !year.IsNil() {
		req.Year = year
	}

	res, err := c.SearchMovie(ctx, req)
	if err != nil {
		return model.Content{}, err
	}

	candidates := make([]titlematch.Candidate, len(res.Results))
	for i, r := range res.Results {
		candidates[i] = titlematch.Candidate{
			Titles: []string{r.Title, r.OriginalTitle},
			Year:   yearOf(r.ReleaseDate),
		}
	}

	i, ok := titlematch.Best(title, year, titlematch.YearWithinOne, candidates)
	if !ok {
		return model.Content{}, classification.ErrUnmatched
	}

	d, err := c.MovieDetails(ctx, tmdb.MovieDetailsRequest{ID: res.Results[i].ID})
	if err != nil {
		return model.Content{}, notFoundIsUnmatched(err)
	}

	return tmdb.MovieDetailsToMovieModel(d)
}

// TMDBSearchTV finds a TV show on TMDB and returns its full details.
func TMDBSearchTV(ctx context.Context, c tmdb.Client, title string, year model.Year) (model.Content, error) {
	req := tmdb.SearchTvRequest{Query: title, IncludeAdult: true}
	if !year.IsNil() {
		req.FirstAirDateYear = year
	}

	res, err := c.SearchTv(ctx, req)
	if err != nil {
		return model.Content{}, err
	}

	candidates := make([]titlematch.Candidate, len(res.Results))
	for i, r := range res.Results {
		candidates[i] = titlematch.Candidate{
			Titles: []string{r.Name, r.OriginalName},
			Year:   yearOf(r.FirstAirDate),
		}
	}

	i, ok := titlematch.Best(title, year, titlematch.YearIgnored, candidates)
	if !ok {
		return model.Content{}, classification.ErrUnmatched
	}

	d, err := c.TvDetails(ctx, tmdb.TvDetailsRequest{
		SeriesID:         res.Results[i].ID,
		AppendToResponse: []string{"external_ids"},
	})
	if err != nil {
		return model.Content{}, notFoundIsUnmatched(err)
	}

	return tmdb.TvShowDetailsToTvShowModel(d)
}

func notFoundIsUnmatched(err error) error {
	if errors.Is(err, tmdb.ErrNotFound) {
		return classification.ErrUnmatched
	}

	return err
}

// yearOf reads the year from an ISO date such as "2008-01-20".
func yearOf(date string) model.Year {
	if len(date) < 4 {
		return 0
	}

	y := 0

	for _, ch := range date[:4] {
		if ch < '0' || ch > '9' {
			return 0
		}

		y = y*10 + int(ch-'0')
	}

	return model.Year(y)
}

type tmdbSearcher struct {
	client func() (tmdb.Client, error)
}

func (t tmdbSearcher) search(ctx context.Context, q Query, _ func()) (model.Content, error) {
	c, err := t.client()
	if err != nil {
		return model.Content{}, err
	}

	if q.Kind == KindShow {
		return TMDBSearchTV(ctx, c, q.Title, q.Year)
	}

	return TMDBSearchMovie(ctx, c, q.Title, q.Year)
}
