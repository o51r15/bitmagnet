package metadataagents

import (
	"regexp"
	"strconv"
	"strings"

	"github.com/bitmagnet-io/bitmagnet/internal/titlematch"
)

// BookGuess is a title and (maybe) an author read from a release name.
type BookGuess struct {
	Title  string
	Author string
	// Number is the volume, book or part number in the name ("Vol. 04",
	// "Book 3", "#2"); 0 when there is none.
	Number int
}

var (
	bookExt       = regexp.MustCompile(`(?i)\.(epub|mobi|azw3?|pdf|djvu|cbz|cbr|fb2|lit|rtf|txt|docx?|m4b|mp3|m4a|flac|ogg|aac|zip|rar|7z)$`)
	bookBrackets  = regexp.MustCompile(`\[[^\]]*\]|\{[^}]*\}`)
	bookParens    = regexp.MustCompile(`\([^)]*\)`)
	bookJunk      = regexp.MustCompile(`(?i)\b(epub|mobi|azw3?|pdf|djvu|fb2|m4b|mp3|m4a|flac|\d{2,3}\s?kbps|unabridged|abridged|audiobooks?|ebooks?|retail|scan|ocr|v\d(\.\d)*|r\d\.\d|multi)\b`)
	bookYears     = regexp.MustCompile(`\b(19|20)\d{2}\b`)
	bookSpaces    = regexp.MustCompile(`\s+`)
	bookByAuthor  = regexp.MustCompile(`(?i)^(.+?)\s+by\s+(.+)$`)
	bookSeriesNum = regexp.MustCompile(`(?i),?\s*\b(book|bk|vol|volume|#)\s*\.?\s*\d+\b.*$`)
	bookNumber    = regexp.MustCompile(`(?i)(?:\b(?:book|bk|vol|volume|part|pt|tome)\s*\.?|#)\s*0*(\d{1,4})\b`)
)

// volumeNumber finds a volume, book or part number such as "Vol. 04", "Book
// 3", "Part 2" or "#11"; 0 when there is none.
func volumeNumber(s string) int {
	m := bookNumber.FindStringSubmatch(s)
	if m == nil {
		return 0
	}

	n, err := strconv.Atoi(m[1])
	if err != nil {
		return 0
	}

	return n
}

// numbersAgree is false only when both sides name a volume and they differ:
// "Slime Vol. 04" must not match "Slime, Vol. 11", but a name or a candidate
// without a number still matches on its title.
func numbersAgree(guess, candidate int) bool {
	return guess == 0 || candidate == 0 || guess == candidate
}

func cleanBookPart(s string) string {
	s = bookBrackets.ReplaceAllString(s, " ")
	s = bookParens.ReplaceAllString(s, " ")
	s = strings.NewReplacer("_", " ", ".", " ").Replace(s)
	s = bookJunk.ReplaceAllString(s, " ")
	s = bookYears.ReplaceAllString(s, " ")

	return strings.Trim(bookSpaces.ReplaceAllString(s, " "), " -,")
}

// BookGuesses reads a release name such as "Andy Weir - Project Hail Mary
// (2021) [EPUB]" or "The Perfect Son by Freida McFadden EPUB" and returns
// (title, author) guesses, the likeliest first. With "A - B" both orders are
// returned, as names come either way round.
func BookGuesses(name string) []BookGuess {
	raw := bookExt.ReplaceAllString(strings.TrimSpace(name), "")
	raw = bookBrackets.ReplaceAllString(raw, " ")
	raw = bookParens.ReplaceAllString(raw, " ")

	// A trailing part that is only a format word ("Stephen King - Joyland -
	// Epub", "Macbeth - William Shakespeare - Ebook") is not the title.
	for {
		i := strings.LastIndex(raw, " - ")
		if i <= 0 || cleanBookPart(raw[i+3:]) != "" {
			break
		}

		raw = strings.TrimSpace(raw[:i])
	}

	var out []BookGuess

	number := volumeNumber(raw)

	add := func(title, author string) {
		title = strings.TrimSpace(bookSeriesNum.ReplaceAllString(cleanBookPart(title), ""))
		author = cleanBookPart(author)

		if title != "" {
			out = append(out, BookGuess{Title: title, Author: author, Number: number})
		}
	}

	if m := bookByAuthor.FindStringSubmatch(cleanBookPart(raw)); m != nil {
		add(m[1], m[2])
	}

	if i := strings.Index(raw, " - "); i > 0 {
		left, right := raw[:i], raw[i+3:]
		// Author - Series 01 - Title: the title is the last part
		if j := strings.LastIndex(right, " - "); j > 0 {
			right = right[j+3:]
		}

		add(right, left)
		add(left, right)
	} else {
		add(raw, "")
	}

	return out
}

// AuthorAgrees is true when some word (3+ letters) of the guessed author is
// in the candidate's author list, or no author was guessed.
func AuthorAgrees(guess, candidate string) bool {
	if guess == "" {
		return true
	}

	c := " " + titlematch.Normalize(candidate) + " "

	for _, w := range strings.Fields(titlematch.Normalize(guess)) {
		if len(w) >= 3 && strings.Contains(c, " "+w+" ") {
			return true
		}
	}

	return false
}

// bookTitleScore compares a guessed title with a candidate, also without its
// subtitle ("Title: A Novel", "Title, or Another Name").
func bookTitleScore(guess, title, subtitle string) float64 {
	best := 0.0

	for _, t := range []string{title, strings.Split(title, ":")[0], strings.Split(title, ",")[0], title + " " + subtitle} {
		if s := titlematch.Score(guess, t); s > best {
			best = s
		}
	}

	return best
}
