package parsers

import (
	"regexp"
	"strconv"
	"strings"
	"unicode"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

// Release names often carry junk in front of the real title: a website tag
// ("www.UIndex.org - Family.Guy.S02E06"), a release-group tag
// ("[HorribleSubs] Show - 06"), or a block of CJK text from a release site
// before the Latin title. Left in place, the junk becomes part of the parsed
// title and no metadata provider can match it. cleanName removes it before
// any other parsing.

// A leading website: "www.site.tld", or "site.tld" followed by a separator.
var leadingSiteRegex = regexp.MustCompile(
	`(?i)^[\s\[\(【]*(?:https?://)?(?:www\.[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,12}\b|[a-z0-9-]+\.(?:com|org|net|to|tv|me|cc|info|xyz|club|top|site|ws|se|ru|cn|vip|la)(?:\s*[-–—|:]+|\s*[\]\)】]))[\s\]\)】]*(?:[-–—|:]+\s*)?`,
)

// A leading bracketed tag: "[Group]", "【Group】", "(Group)". At most 60 characters,
// so a whole title in brackets is left alone.
var leadingTagRegex = regexp.MustCompile(`^\s*(?:\[[^\]]{1,60}\]|【[^】]{1,60}】)\s*[-_.]?\s*`)

// stripLeadingTag removes one leading tag, unless another tag comes straight
// after it: in "[Group][Title][07]" the title itself is in brackets.
func stripLeadingTag(s string) string {
	loc := leadingTagRegex.FindStringIndex(s)
	if loc == nil {
		return s
	}

	rest := strings.TrimLeft(s[loc[1]:], " ")
	if rest == "" || strings.HasPrefix(rest, "[") || strings.HasPrefix(rest, "【") {
		return s
	}

	return rest
}

// The first Latin title that leads to an episode marker or a year, used to cut
// a CJK release-site prefix: "…[…].Our.Generation.S01.2025…" → "Our.Generation.S01…".
var latinTitleRegex = regexp.MustCompile(
	`[A-Za-z][A-Za-z0-9'&!:]*(?:[ ._-]+[A-Za-z0-9'&!:]+)*[ ._](?:[Ss]\d{1,2}(?:[Ee]\d{1,3})?\b|(?:19|20)\d{2}\b)`,
)

var leadingEpisodeRegex = regexp.MustCompile(`^[Ss]\d{1,2}[Ee]\d{1,3}[ ._]+`)

func hasCJK(s string) bool {
	for _, r := range s {
		if unicode.In(r, unicode.Han, unicode.Hiragana, unicode.Katakana, unicode.Hangul) {
			return true
		}
	}

	return false
}

// cleanName strips leading website, release-group and CJK release-site junk.
// It never returns an empty string: if stripping would leave nothing useful,
// the input comes back unchanged.
func cleanName(input string) string {
	s := input

	for i := 0; i < 4; i++ {
		before := s
		s = leadingSiteRegex.ReplaceAllString(s, "")
		s = stripLeadingTag(s)
		if s == before {
			break
		}
	}

	if hasCJK(s) {
		if loc := latinTitleRegex.FindStringIndex(s); loc != nil && loc[0] > 0 {
			s = leadingEpisodeRegex.ReplaceAllString(s[loc[0]:], "")
		}
	}

	s = strings.TrimSpace(s)
	if !hasLetter(s) {
		return input
	}

	return s
}

func hasLetter(s string) bool {
	for _, r := range s {
		if unicode.IsLetter(r) {
			return true
		}
	}

	return false
}

// Fansub-style absolute numbering: "Tonari no Kaibutsu-kun - 06 [1080p]".
// Two to four digits: "Title - 2 (2004)" is usually a movie sequel, not an episode.
var animeEpisodeRegex = regexp.MustCompile(`^(.*?[\p{L}\p{N}].*?)\s+-\s+(\d{2,4})(?:v\d)?(?:\s|\[|\(|\.|$)`)

var yearAnywhereRegex = regexp.MustCompile(`\b(?:19|20)\d{2}\b`)

// parseAnimeEpisode reads "Title - 06" as season 1, episode 6. A number that
// looks like a year, or a year later in the name, means it is not an episode.
func parseAnimeEpisode(input string) (string, model.Episodes, string, bool) {
	m := animeEpisodeRegex.FindStringSubmatchIndex(input)
	if m == nil {
		return "", nil, "", false
	}

	num := input[m[4]:m[5]]
	if len(num) == 4 && (strings.HasPrefix(num, "19") || strings.HasPrefix(num, "20")) {
		return "", nil, "", false
	}

	if yearAnywhereRegex.MatchString(input[m[5]:]) {
		return "", nil, "", false
	}

	n, err := strconv.Atoi(num)
	if err != nil || n == 0 {
		return "", nil, "", false
	}

	title := cleanTitle(preferLatinAlternative(input[m[2]:m[3]]))
	if title == "" {
		return "", nil, "", false
	}

	return title, model.Episodes{}.AddEpisode(1, n), input[m[5]:], true
}

// preferLatinAlternative picks the Latin title from "原題 / Latin Title" so a
// metadata provider can search for it. Names without CJK are unchanged.
func preferLatinAlternative(s string) string {
	if !hasCJK(s) || !strings.Contains(s, "/") {
		return s
	}

	parts := strings.Split(s, "/")
	for i := len(parts) - 1; i >= 0; i-- {
		p := strings.TrimSpace(parts[i])
		if p != "" && !hasCJK(p) && hasLetter(p) {
			return p
		}
	}

	return s
}
