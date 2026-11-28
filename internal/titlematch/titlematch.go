// Package titlematch decides whether a title parsed from a torrent name is the
// same as a title a metadata service returned.
//
// The rule: both titles are normalised, then compared by edit distance as a
// share of the longer title. A candidate is accepted when it reaches the
// threshold (85% by default). Normalisation treats "&" as "and", ignores a
// leading "The", a trailing year and punctuation. A region tag on the
// candidate ("The Office (US)") is ignored at a small cost, so a candidate
// without one wins a tie. Movies must also be within a year of the parsed
// year when both are known.
package titlematch

import (
	"math"
	"regexp"
	"strings"
	"sync/atomic"

	"github.com/agnivade/levenshtein"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/regex"
	"github.com/mozillazg/go-unidecode"
)

// DefaultStrictness is the share of the title that must agree, in percent.
const DefaultStrictness = 85

// regionPenalty is taken off the score when the candidate's region tag had to
// be ignored to match.
const regionPenalty = 0.1

var threshold atomic.Int64

func init() { threshold.Store(DefaultStrictness) }

// SetStrictness sets the threshold in percent (clamped to 50..100).
func SetStrictness(percent int) {
	if percent < 50 {
		percent = 50
	}

	if percent > 100 {
		percent = 100
	}

	threshold.Store(int64(percent))
}

// Strictness returns the threshold in percent.
func Strictness() int { return int(threshold.Load()) }

var (
	joinedPunct  = regexp.MustCompile(`['’]|\.(\S)`)
	otherPunct   = regexp.MustCompile(`[^a-z0-9]+`)
	leadingThe   = regexp.MustCompile(`^the\s+`)
	trailingYear = regexp.MustCompile(`\s*[(\[]?\b(19|20)\d{2}[)\]]?\s*$`)
	regionTag    = regexp.MustCompile(`\s*[(\[]?\b(us|uk|au|ca|nz|ie|in|fr|de|jp|kr|pl|fi|se|no|dk|nl|es|it|br|mx)[)\]]?\s*$`)
)

// Normalize lower-cases a title, folds accents, and drops what usually differs
// between a release name and a catalogue entry.
func Normalize(s string) string {
	s = strings.ToLower(unidecode.Unidecode(s))
	s = strings.ReplaceAll(s, "&", " and ")
	s = strings.ReplaceAll(s, "+", " plus ")
	s = joinedPunct.ReplaceAllString(s, "$1") // Marvel's, S.H.I.E.L.D.
	s = otherPunct.ReplaceAllString(s, " ")
	s = regex.NormalizeString(s)
	s = strings.TrimSpace(trailingYear.ReplaceAllString(s, ""))
	s = leadingThe.ReplaceAllString(s, "")

	return strings.TrimSpace(s)
}

func stripRegion(s string) (string, bool) {
	out := strings.TrimSpace(regionTag.ReplaceAllString(s, ""))
	return out, out != s && out != ""
}

func similarity(a, b string) float64 {
	if a == "" || b == "" {
		return 0
	}

	longest := math.Max(float64(len([]rune(a))), float64(len([]rune(b))))

	return 1 - float64(levenshtein.ComputeDistance(a, b))/longest
}

// Score compares a parsed title with one candidate title; 1 is identical.
func Score(target, candidate string) float64 {
	t := Normalize(target)
	c := Normalize(candidate)
	best := similarity(t, c)

	// "The Office (US)" against "The Office": ignore the tag, at a small cost.
	if stripped, ok := stripRegion(c); ok {
		if _, targetHasTag := stripRegion(t); !targetHasTag {
			if s := similarity(t, stripped) - regionPenalty; s > best {
				best = s
			}
		}
	}

	return best
}

// Candidate is one result from a metadata service.
type Candidate struct {
	Titles []string   // title, original title, alternatives
	Year   model.Year // release or first-air year, 0 when unknown
}

// YearRule says how strictly years must agree.
type YearRule int

const (
	YearIgnored   YearRule = iota // TV: the first-air year often differs from the year in the name
	YearWithinOne                 // movies: release years differ by a year across regions
)

// Best returns the index of the best candidate that clears the threshold, and
// false when none does. Ties go to the smaller raw edit distance, then to the
// earlier candidate (services return their best guess first).
func Best(target string, year model.Year, rule YearRule, candidates []Candidate) (int, bool) {
	minScore := float64(Strictness()) / 100
	bestIdx, bestScore, bestDist := -1, -1.0, math.MaxInt
	normTarget := Normalize(target)

	for i, c := range candidates {
		if rule == YearWithinOne && !year.IsNil() && !c.Year.IsNil() {
			d := int(year) - int(c.Year)
			if d < -1 || d > 1 {
				continue
			}
		}

		for _, title := range c.Titles {
			if title == "" {
				continue
			}

			s := Score(target, title)
			if s < minScore {
				continue
			}

			dist := levenshtein.ComputeDistance(normTarget, Normalize(title))
			if s > bestScore || (s == bestScore && dist < bestDist) {
				bestIdx, bestScore, bestDist = i, s, dist
			}
		}
	}

	return bestIdx, bestIdx >= 0
}
