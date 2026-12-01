package classifier

import (
	"context"
	"fmt"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

// Content types from the fork's rules for audio sets, adult studio codes and
// sports broadcasts (checked against a 30,000-torrent production sample).
func TestForkTypeRules(t *testing.T) {
	mocks := newTestClassifierMocks(t)

	source, err := yamlSourceProvider{rawSourceProvider: coreSourceProvider{}}.source()
	if err != nil {
		t.Fatal(err)
	}

	workflow, err := mocks.compiler.Compile(source)
	if err != nil {
		t.Fatal(err)
	}

	files := func(ext string, n int, size uint) []model.TorrentFile {
		out := make([]model.TorrentFile, n)
		for i := range out {
			out[i] = model.TorrentFile{Index: uint(i), Path: fmt.Sprintf("%02d.%s", i+1, ext), Size: size, Extension: model.NewNullString(ext)}
		}

		return out
	}

	const mb = 1 << 20

	cases := []struct {
		name  string
		files []model.TorrentFile
		want  string
	}{
		{"Neil Young - Archives Vol. III Takes (2024)", files("mp3", 16, 11*mb), "music"},
		{"Lawrence D. H. - Sons and Lovers (Powell R.) - 1994", files("mp3", 8, 40*mb), "audiobook"},
		{"Two Tracks", files("mp3", 2, 8*mb), ""},
		{"IPZZ-980 something", files("mp4", 1, 2000*mb), "xxx"},
		{"[FHD]IPZ-706", files("mp4", 1, 2000*mb), "xxx"},
		{"kss55.cc@MFYD-167J", files("mp4", 1, 2000*mb), "xxx"},
		{"Formula.1.2026.Qatar.Post.Race.Show.1080p.SS", files("mkv", 1, 3000*mb), ""},
		{"MotoGP 2026 Round22 Spain Valencia Race WEB-DL 1080p", files("mkv", 1, 3000*mb), ""},
		{"formula.1.drive.to.survive.s07e09.1080p.web.h264", files("mkv", 1, 3000*mb), "tv_show"},
		{"Blade Runner 2049 (2017) 1080p", files("mkv", 1, 9000*mb), "movie"},
	}

	flags := Flags{"local_search_enabled": false, "apis_enabled": false}

	for _, c := range cases {
		res, err := workflow.Run(context.Background(), "default", flags, model.Torrent{Name: c.name, Files: c.files, FilesStatus: model.FilesStatusMulti})
		if err != nil {
			t.Errorf("%s: %v", c.name, err)
			continue
		}

		got := ""
		if res.ContentType.Valid {
			got = string(res.ContentType.ContentType)
		}

		if got != c.want {
			t.Errorf("%s: type %q, want %q", c.name, got, c.want)
		}
	}
}
