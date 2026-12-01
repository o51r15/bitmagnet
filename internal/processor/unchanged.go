package processor

import (
	"maps"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

// sameAsStored reports whether the stored row with this ID already holds what
// classification just produced, so writing it again would change nothing.
//
// Every column the processor sets is compared except tsv, which is derived
// from the torrent's name and files and from the attached content: those are
// covered by Size/FilesCount (file info arriving later changes them) and by the
// content reference. The search index row and its content are written as
// before whenever anything differs.
func sameAsStored(stored []model.TorrentContent, id string, next model.TorrentContent) bool {
	for _, old := range stored {
		if old.ID != id {
			continue
		}

		return old.ContentType == next.ContentType &&
			old.ContentSource == next.ContentSource &&
			old.ContentID == next.ContentID &&
			maps.Equal(old.Languages, next.Languages) &&
			episodesEqual(old.Episodes, next.Episodes) &&
			old.VideoResolution == next.VideoResolution &&
			old.VideoSource == next.VideoSource &&
			old.VideoCodec == next.VideoCodec &&
			old.Video3D == next.Video3D &&
			old.VideoModifier == next.VideoModifier &&
			old.ReleaseGroup == next.ReleaseGroup &&
			old.Seeders == next.Seeders &&
			old.Leechers == next.Leechers &&
			old.PublishedAt.Equal(next.PublishedAt) &&
			old.Size == next.Size &&
			old.FilesCount == next.FilesCount
	}

	return false
}

func episodesEqual(a, b model.Episodes) bool {
	if len(a) != len(b) {
		return false
	}

	for season, eps := range a {
		other, ok := b[season]
		if !ok || len(other) != len(eps) {
			return false
		}

		for ep := range eps {
			if _, ok := other[ep]; !ok {
				return false
			}
		}
	}

	return true
}
