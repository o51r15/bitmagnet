package parsers

import (
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

func TestCleanName(t *testing.T) {
	cases := map[string]string{
		"www.UIndex.org    -    Family.Guy.S02E06.720p.HEVC":     "Family.Guy.S02E06.720p.HEVC",
		"www.scenetime.com - Sofia.the.First.S02E29.720p.WEB":    "Sofia.the.First.S02E29.720p.WEB",
		"[HorribleSubs] Tonari no Kaibutsu-kun - 06 [1080p].mkv": "Tonari no Kaibutsu-kun - 06 [1080p].mkv",
		"[73ACG] 碧蓝航线 [BDrip 1080p]":                             "碧蓝航线 [BDrip 1080p]",
		"【高清剧集网 www.TTHDTT.com】Pretty.Dangerous.S01.2026.2160p":  "Pretty.Dangerous.S01.2026.2160p",
		"中文字幕 www.DDHDTV.com 爱我[第12集].Love.Me.S01.1080p.WEB-DL":  "Love.Me.S01.1080p.WEB-DL",
		// Left alone:
		"Mr.Robot.S01E01.720p":           "Mr.Robot.S01E01.720p",
		"The.Office.US.S05E01.720p":      "The.Office.US.S05E01.720p",
		"Air.Crash.Investigation.S11E05": "Air.Crash.Investigation.S11E05",
		"[1080p]":                        "[1080p]",
		"Spider-Man - 2 (2004) 1080p":    "Spider-Man - 2 (2004) 1080p",
		"碧蓝航线":                           "碧蓝航线",
	}
	for in, want := range cases {
		if got := cleanName(in); got != want {
			t.Errorf("cleanName(%q)\n got %q\nwant %q", in, got, want)
		}
	}
}

func TestParseTitleYearEpisodesCleansAndReadsAnime(t *testing.T) {
	unknown := model.NullContentType{}
	cases := []struct {
		in      string
		title   string
		episode int
	}{
		{"www.UIndex.org    -    Family.Guy.S02E06.Death.Is.a.Bitch.720p", "Family Guy", 6},
		{"[HorribleSubs] Tonari no Kaibutsu-kun - 06 [1080p].mkv", "Tonari no Kaibutsu-kun", 6},
		{"[LoliHouse] Futsutsuka na Akujo dewa Gozaimasu ga - 08 [WebRip 1080p HEVC-10bit AAC]", "Futsutsuka na Akujo dewa Gozaimasu ga", 8},
		{"Love.and.Hip.Hop.Miami.S04E12.Bottoms.Up.1080p.WEB.h264", "Love and Hip Hop Miami", 12},
	}
	for _, c := range cases {
		title, _, eps, _, err := ParseTitleYearEpisodes(unknown, c.in)
		if err != nil {
			t.Errorf("%q: %v", c.in, err)
			continue
		}
		if title != c.title {
			t.Errorf("%q: title %q, want %q", c.in, title, c.title)
		}
		found := false
		for _, s := range eps {
			if _, ok := s[c.episode]; ok {
				found = true
			}
		}
		if !found {
			t.Errorf("%q: episode %d not found in %v", c.in, c.episode, eps)
		}
	}

	// A movie sequel with a dash is not read as an episode.
	if _, _, eps, _, _ := ParseTitleYearEpisodes(unknown, "Spider-Man - 2 (2004) 1080p"); len(eps) > 0 {
		t.Errorf("sequel read as episodes: %v", eps)
	}
}
