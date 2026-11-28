package dbimport

import (
	"encoding/base32"
	"encoding/base64"
	"encoding/hex"
	"net/url"
	"strconv"
	"strings"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

// column roles recognised by name, in every format
var (
	hashNames   = []string{"info_hash", "infohash", "hash", "btih", "info_hash_hex", "torrent_hash", "hash_hex", "ih"}
	magnetNames = []string{"magnet", "magnet_link", "magnet_uri", "magneturi", "magnetlink", "link"}
	nameNames   = []string{"name", "title", "torrent_name", "torrentname", "filename", "dn"}
	sizeNames   = []string{"size", "length", "total_size", "totalsize", "size_bytes", "filesize", "bytes"}
	catNames    = []string{"category", "content_type", "contenttype", "cat", "category_id", "categoryid", "type", "tags"}
	dateNames   = []string{
		"published_at", "publishedat", "published", "date", "dt", "added", "added_at", "created_at", "createdat",
		"created", "discovered_on", "discoveredon", "upload_date", "uploaded", "uploaded_at", "pub_date", "pubdate", "time",
	}
)

// normColumn lower-cases a header and drops quotes and "(...)" suffixes such
// as "HASH(B64)".
func normColumn(s string) string {
	s = strings.ToLower(strings.TrimSpace(strings.Trim(s, "`\"[]' \ufeff")))
	if i := strings.IndexByte(s, '('); i > 0 {
		s = strings.TrimSpace(s[:i])
	}

	return s
}

// columnMap holds the position of each known role, -1 when absent.
type columnMap struct {
	hash, magnet, name, size, cat, date int
}

func (m columnMap) known() bool { return m.hash >= 0 || m.magnet >= 0 }

func findIn(cols []string, names []string) int {
	for _, n := range names {
		for i, c := range cols {
			if c == n {
				return i
			}
		}
	}

	return -1
}

func mapColumns(raw []string) columnMap {
	cols := make([]string, len(raw))
	for i, c := range raw {
		cols[i] = normColumn(c)
	}

	return columnMap{
		hash:   findIn(cols, hashNames),
		magnet: findIn(cols, magnetNames),
		name:   findIn(cols, nameNames),
		size:   findIn(cols, sizeNames),
		cat:    findIn(cols, catNames),
		date:   findIn(cols, dateNames),
	}
}

// hashFromText reads an info hash written as 40 hex digits, \x or 0x hex
// (Postgres bytea, MySQL), base64, base32 or inside a magnet link.
func hashFromText(s string) string {
	s = strings.TrimSpace(s)
	if s == "" {
		return ""
	}

	lower := strings.ToLower(s)

	switch {
	case len(s) == 40 && isHex(s):
		return lower
	case len(s) == 42 && (strings.HasPrefix(lower, `\x`) || strings.HasPrefix(lower, "0x")) && isHex(s[2:]):
		return lower[2:]
	case strings.HasPrefix(lower, "magnet:"):
		return hashFromMagnet(s)
	case strings.HasPrefix(lower, "urn:btih:"):
		return hashFromText(s[9:])
	case len(s) == 32:
		if b, err := base32.StdEncoding.DecodeString(strings.ToUpper(s)); err == nil && len(b) == 20 {
			return hex.EncodeToString(b)
		}
	case len(s) == 27 || len(s) == 28:
		for _, enc := range []*base64.Encoding{base64.StdEncoding, base64.RawStdEncoding, base64.URLEncoding, base64.RawURLEncoding} {
			if b, err := enc.DecodeString(s); err == nil && len(b) == 20 {
				return hex.EncodeToString(b)
			}
		}
	}

	return ""
}

// hashFromBytes reads a 20-byte binary hash, or text in any form above.
func hashFromBytes(b []byte) string {
	if len(b) == 20 {
		return hex.EncodeToString(b)
	}

	return hashFromText(string(b))
}

func hashFromMagnet(s string) string {
	u, err := url.Parse(strings.TrimSpace(s))
	if err != nil {
		return ""
	}

	for _, xt := range u.Query()["xt"] {
		if strings.HasPrefix(strings.ToLower(xt), "urn:btih:") {
			return hashFromText(xt[9:])
		}
	}

	return ""
}

// nameFromMagnet returns a magnet link's dn.
func nameFromMagnet(s string) string {
	u, err := url.Parse(strings.TrimSpace(s))
	if err != nil {
		return ""
	}

	return u.Query().Get("dn")
}

func isHex(s string) bool {
	for i := 0; i < len(s); i++ {
		c := s[i]
		if (c < '0' || c > '9') && (c < 'a' || c > 'f') && (c < 'A' || c > 'F') {
			return false
		}
	}

	return len(s) > 0
}

func decodeHex(s string) ([]byte, bool) {
	b, err := hex.DecodeString(s)
	return b, err == nil
}

// parseSize reads a size in bytes; decimals are truncated.
func parseSize(s string) uint {
	s = strings.TrimSpace(s)
	if s == "" {
		return 0
	}

	if n, err := strconv.ParseUint(s, 10, 64); err == nil {
		return uint(n)
	}

	if f, err := strconv.ParseFloat(s, 64); err == nil && f > 0 {
		return uint(f)
	}

	return 0
}

// parseCategory reads a category name, or a numeric The Pirate Bay category
// (100-699).
func parseCategory(s string) model.NullContentType {
	s = strings.TrimSpace(s)
	if n, err := strconv.Atoi(s); err == nil {
		if n >= 100 && n < 700 {
			return parseTPBCategory(n, "")
		}

		return model.NullContentType{}
	}

	return parseContentType(s)
}

// parseContentType converts a label to a content type. Accepts bitmagnet
// names ("movie", "tv_show") and common labels ("Movies", "TV", "Music").
func parseContentType(s string) model.NullContentType {
	s = strings.TrimSpace(strings.ToLower(s))

	ct := func(t model.ContentType) model.NullContentType { return model.NewNullContentType(t) }

	switch s {
	case "movie", "movies", "film", "films":
		return ct(model.ContentTypeMovie)
	case "tv_show", "tv", "tv shows", "tvshows", "television", "series":
		return ct(model.ContentTypeTvShow)
	case "music", "audio":
		return ct(model.ContentTypeMusic)
	case "ebook", "ebooks", "book", "books":
		return ct(model.ContentTypeEbook)
	case "comic", "comics":
		return ct(model.ContentTypeComic)
	case "audiobook", "audiobooks", "audio books":
		return ct(model.ContentTypeAudiobook)
	case "game", "games":
		return ct(model.ContentTypeGame)
	case "software", "apps", "app", "application", "applications":
		return ct(model.ContentTypeSoftware)
	case "xxx", "adult", "porn":
		return ct(model.ContentTypeXxx)
	}

	// RARBG-style prefixes: movies_x264, tv_sd, games_pc_iso ...
	for _, p := range []struct {
		prefix string
		t      model.ContentType
	}{
		{"movie", model.ContentTypeMovie}, {"tv", model.ContentTypeTvShow}, {"game", model.ContentTypeGame},
		{"music", model.ContentTypeMusic}, {"software", model.ContentTypeSoftware}, {"xxx", model.ContentTypeXxx},
		{"ebook", model.ContentTypeEbook}, {"anime", model.ContentTypeTvShow},
	} {
		if strings.HasPrefix(s, p.prefix) {
			return ct(p.t)
		}
	}

	return model.NullContentType{}
}

// parseDateFlexible reads dates in common layouts and Unix seconds or
// milliseconds.
func parseDateFlexible(s string) time.Time {
	s = strings.TrimSpace(s)
	if s == "" {
		return time.Time{}
	}

	if n, err := strconv.ParseInt(s, 10, 64); err == nil {
		switch {
		case n > 946684800 && n < 4102444800:
			return time.Unix(n, 0).UTC()
		case n > 946684800000 && n < 4102444800000:
			return time.UnixMilli(n).UTC()
		}

		return time.Time{}
	}

	if f, err := strconv.ParseFloat(s, 64); err == nil && f > 946684800 && f < 4102444800 {
		return time.Unix(int64(f), 0).UTC()
	}

	for _, layout := range []string{
		time.RFC3339,
		time.RFC3339Nano,
		"2006-01-02 15:04:05",
		"2006-01-02 15:04:05.999999",
		"2006-01-02 15:04:05-07",
		"2006-01-02T15:04:05",
		"2006-01-02",
		"2006-Jan-02 15:04:05",
		"02 Jan 2006 15:04:05",
		time.RFC1123,
		time.RFC1123Z,
	} {
		if t, err := time.Parse(layout, s); err == nil {
			return t
		}
	}

	return time.Time{}
}

// rowValue is one field as read from a file.
type rowValue struct {
	text   string
	binary []byte
	null   bool
}

// itemFromRow builds an item from a row whose columns are known.
func itemFromRow(m columnMap, get func(int) rowValue) (ParsedItem, bool) {
	var item ParsedItem

	if m.hash >= 0 {
		v := get(m.hash)
		if v.binary != nil {
			item.InfoHash = hashFromBytes(v.binary)
		} else {
			item.InfoHash = hashFromText(v.text)
		}
	}

	if item.InfoHash == "" && m.magnet >= 0 {
		v := get(m.magnet)
		item.InfoHash = hashFromMagnet(v.text)
		item.Name = nameFromMagnet(v.text)
	}

	if item.InfoHash == "" {
		return item, false
	}

	if m.name >= 0 {
		if v := get(m.name); !v.null && strings.TrimSpace(v.text) != "" {
			item.Name = strings.TrimSpace(v.text)
		}
	}

	if m.size >= 0 {
		item.Size = parseSize(get(m.size).text)
	}

	if m.cat >= 0 {
		item.ContentType = parseCategory(get(m.cat).text)
	}

	if m.date >= 0 {
		item.PublishedAt = parseDateFlexible(get(m.date).text)
	}

	return item, true
}

// itemFromUnknownRow guesses for rows without column names: the first value
// that is an info hash, the first longer text as the name, and the first
// large number as the size.
func itemFromUnknownRow(vals []rowValue) (ParsedItem, bool) {
	var item ParsedItem

	hashAt := -1

	for i, v := range vals {
		h := ""
		if v.binary != nil {
			h = hashFromBytes(v.binary)
		} else if !v.null {
			h = hashFromText(v.text)
		}

		if h != "" {
			item.InfoHash, hashAt = h, i
			break
		}
	}

	if hashAt < 0 {
		return item, false
	}

	for i, v := range vals {
		if i == hashAt || v.null || v.binary != nil {
			continue
		}

		t := strings.TrimSpace(v.text)
		if t == "" {
			continue
		}

		if _, err := strconv.ParseFloat(t, 64); err == nil {
			if item.Size == 0 {
				if n := parseSize(t); n > 100000 {
					item.Size = n
				}
			}

			continue
		}

		if item.Name == "" && len(t) > 2 {
			item.Name = t
		}
	}

	return item, true
}
