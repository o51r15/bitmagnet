package titlematch

import (
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

func TestNormalize(t *testing.T) {
	cases := map[string]string{
		"The Matrix":                "matrix",
		"Law & Order":               "law and order",
		"Amélie":                    "amelie",
		"Dune (2021)":               "dune",
		"Mr. Robot":                 "mr robot",
		"The Office (US)":           "office us",
		"Marvel's Agents of SHIELD": "marvels agents of shield",
		"S.H.I.E.L.D.":              "shield",
	}
	for in, want := range cases {
		if got := Normalize(in); got != want {
			t.Errorf("Normalize(%q) = %q, want %q", in, got, want)
		}
	}
}

func TestBest(t *testing.T) {
	office := []Candidate{
		{Titles: []string{"The Office (US)"}, Year: 2005},
		{Titles: []string{"The Office"}, Year: 2001},
	}
	if i, ok := Best("The Office", 0, YearIgnored, office); !ok || i != 1 {
		t.Errorf("plain title should prefer the untagged show, got %d %v", i, ok)
	}

	if i, ok := Best("The Office US", 0, YearIgnored, office); !ok || i != 0 {
		t.Errorf("tagged name should pick the US show, got %d %v", i, ok)
	}

	only := []Candidate{{Titles: []string{"The Office (US)"}, Year: 2005}}
	if _, ok := Best("The Office", 0, YearIgnored, only); !ok {
		t.Error("a lone tagged candidate should still match")
	}

	// Distinct titles that the old fixed distance of 5 accepted.
	wrong := map[string]string{
		"Cars":      "Cats",
		"Saw":       "Jaws",
		"Alien":     "Allen",
		"Up":        "Us",
		"Heat":      "Hereat",
		"Batman":    "Batwoman",
		"Spiderman": "Superman",
	}
	for target, cand := range wrong {
		if _, ok := Best(target, 0, YearIgnored, []Candidate{{Titles: []string{cand}}}); ok {
			t.Errorf("%q should not match %q", target, cand)
		}
	}

	right := map[string]string{
		"Amelie":                           "Amélie",
		"Marvels Agents of SHIELD":         "Marvel's Agents of S.H.I.E.L.D.",
		"Law and Order SVU":                "Law & Order: SVU",
		"Lord of the Rings The Two Towers": "The Lord of the Rings: The Two Towers",
	}
	for target, cand := range right {
		if _, ok := Best(target, 0, YearIgnored, []Candidate{{Titles: []string{cand}}}); !ok {
			t.Errorf("%q should match %q (score %.2f)", target, cand, Score(target, cand))
		}
	}
}

func TestYearRule(t *testing.T) {
	c := []Candidate{{Titles: []string{"Dune"}, Year: 1984}, {Titles: []string{"Dune"}, Year: 2021}}
	if i, ok := Best("Dune", model.Year(2021), YearWithinOne, c); !ok || i != 1 {
		t.Errorf("movie year should pick 2021, got %d %v", i, ok)
	}

	if i, ok := Best("Dune", model.Year(2022), YearWithinOne, c); !ok || i != 1 {
		t.Errorf("a year off by one should still match, got %d %v", i, ok)
	}

	if _, ok := Best("Dune", model.Year(2010), YearWithinOne, c); ok {
		t.Error("far-off year should not match a movie")
	}

	if _, ok := Best("Dune", model.Year(2010), YearIgnored, c); !ok {
		t.Error("TV ignores the year")
	}
}

func TestStrictness(t *testing.T) {
	defer SetStrictness(DefaultStrictness)

	c := []Candidate{{Titles: []string{"Breaking Bad Insider"}}}
	if _, ok := Best("Breaking Bad", 0, YearIgnored, c); ok {
		t.Error("should not match at 85%")
	}

	SetStrictness(55)

	if _, ok := Best("Breaking Bad", 0, YearIgnored, c); !ok {
		t.Error("should match at 55%")
	}
}
