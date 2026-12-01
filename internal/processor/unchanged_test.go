package processor

import (
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

func TestSameAsStored(t *testing.T) {
	base := func() model.TorrentContent {
		return model.TorrentContent{
			ID:          "tc1",
			ContentType: model.NewNullContentType(model.ContentTypeTvShow),
			Episodes:    model.Episodes{1: {2: {}}},
			Languages:   model.Languages{model.Language("en"): {}},
			Seeders:     model.NewNullUint(10),
			Size:        1000,
			PublishedAt: time.Date(2026, 1, 1, 0, 0, 0, 0, time.UTC),
		}
	}

	stored := []model.TorrentContent{base()}

	if !sameAsStored(stored, "tc1", base()) {
		t.Error("an identical result should not be written again")
	}

	changes := map[string]func(*model.TorrentContent){
		"matched to a title": func(tc *model.TorrentContent) {
			tc.ContentSource, tc.ContentID = model.NewNullString("tmdb"), model.NewNullString("456")
		},
		"seeders changed":     func(tc *model.TorrentContent) { tc.Seeders = model.NewNullUint(11) },
		"files arrived":       func(tc *model.TorrentContent) { tc.Size, tc.FilesCount = 2000, model.NewNullUint(3) },
		"another episode":     func(tc *model.TorrentContent) { tc.Episodes = model.Episodes{1: {3: {}}} },
		"language added":      func(tc *model.TorrentContent) { tc.Languages[model.Language("fr")] = struct{}{} },
		"resolution parsed":   func(tc *model.TorrentContent) { tc.VideoResolution = model.NewNullVideoResolution(model.VideoResolutionV1080p) },
		"published moved":     func(tc *model.TorrentContent) { tc.PublishedAt = tc.PublishedAt.Add(time.Hour) },
		"release group found": func(tc *model.TorrentContent) { tc.ReleaseGroup = model.NewNullString("NTb") },
	}

	for name, change := range changes {
		next := base()
		change(&next)

		if sameAsStored(stored, "tc1", next) {
			t.Errorf("%s: must be written", name)
		}
	}

	if sameAsStored(stored, "tc2", base()) {
		t.Error("a new row ID (type or match changed) must be written")
	}

	if sameAsStored(nil, "tc1", base()) {
		t.Error("nothing stored yet: must be written")
	}
}
