package dbimport

import (
	"bufio"
	"bytes"
	"compress/bzip2"
	"compress/gzip"
	"encoding/csv"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"strings"
	"time"
	"unicode/utf8"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

// Format identifies a recognised import file format.
type Format string

const (
	FormatCSV    Format = "csv"
	FormatNDJSON Format = "ndjson"
	FormatJSON   Format = "json" // one JSON array of objects
	FormatSQL    Format = "sql"
)

// ParsedItem is one torrent read from an import file.
type ParsedItem struct {
	InfoHash    string                `json:"infoHash"`
	Name        string                `json:"name"`
	Size        uint                  `json:"size"`
	ContentType model.NullContentType `json:"-"`
	PublishedAt time.Time             `json:"-"`
	Table       string                `json:"-"`
}

// errStop ends a read early without it being an error (a row limit, or the
// import was cancelled).
var errStop = errors.New("stop")

// Options narrow a read.
type Options struct {
	Table string // only this table (SQL, SQLite); empty means the best one
}

// TableStats describes one table in a SQL dump or SQLite file.
type TableStats struct {
	Name       string   `json:"name"`
	Rows       int64    `json:"rows"`       // rows with an info hash
	Bad        int64    `json:"bad"`        // rows without a usable info hash
	Columns    []string `json:"columns"`    // empty when the dump did not say
	HashColumn string   `json:"hashColumn"` // empty when guessed per row
}

// Compression of an upload.
const (
	CompressionNone  = ""
	CompressionGzip  = "gzip"
	CompressionBzip2 = "bzip2"
)

// Decompress detects gzip or bzip2 from the first bytes and returns a reader
// of the plain data.
func Decompress(r io.Reader) (io.Reader, string, error) {
	br := bufio.NewReaderSize(r, 64<<10)

	head, _ := br.Peek(4)

	switch {
	case len(head) >= 2 && head[0] == 0x1f && head[1] == 0x8b:
		zr, err := gzip.NewReader(br)
		if err != nil {
			return nil, "", err
		}

		zr.Multistream(true)

		return zr, CompressionGzip, nil
	case len(head) >= 3 && string(head[:3]) == "BZh":
		return bzip2.NewReader(br), CompressionBzip2, nil
	}

	return br, CompressionNone, nil
}

var utf8BOM = []byte{0xef, 0xbb, 0xbf}

var sqlStarts = []string{
	"INSERT", "CREATE", "DROP", "SET", "LOCK", "UNLOCK", "BEGIN", "START TRANSACTION", "COPY", "USE ",
	"PRAGMA", "ALTER", "COMMIT", "REPLACE INTO", "SELECT ", "\\RESTRICT", "\\CONNECT",
}

// DetectFormat guesses the format from the first bytes of a file.
func DetectFormat(data []byte) Format {
	if IsSQLite(data) {
		return FormatSQLite
	}

	data = bytes.TrimPrefix(data, utf8BOM)

	// Skip blank lines and SQL comments to the first real line.
	text := string(data)
	sawSQLComment := false

	for {
		text = strings.TrimLeft(text, " \t\r\n")

		if strings.HasPrefix(text, "--") {
			sawSQLComment = true

			if i := strings.IndexByte(text, '\n'); i >= 0 {
				text = text[i+1:]
				continue
			}

			text = ""
		} else if strings.HasPrefix(text, "/*") {
			sawSQLComment = true

			if i := strings.Index(text, "*/"); i >= 0 {
				text = text[i+2:]
				continue
			}

			text = ""
		}

		break
	}

	if text == "" {
		if sawSQLComment {
			return FormatSQL
		}

		return FormatCSV
	}

	switch text[0] {
	case '{':
		return FormatNDJSON
	case '[':
		return FormatJSON
	}

	upper := strings.ToUpper(text)
	for _, p := range sqlStarts {
		if strings.HasPrefix(upper, p) {
			return FormatSQL
		}
	}

	if sawSQLComment {
		return FormatSQL
	}

	return FormatCSV
}

// DetectFormatFromReader peeks the first 64 KB to detect the format and
// returns a reader that replays them.
func DetectFormatFromReader(r io.Reader) (Format, io.Reader) {
	peek := make([]byte, 64<<10)
	n, _ := io.ReadFull(r, peek)
	peek = peek[:n]

	return DetectFormat(peek), io.MultiReader(bytes.NewReader(peek), r)
}

// ParseStream reads a text format and calls fn per item. fn may return
// errStop to end early. It returns per-table statistics.
func ParseStream(format Format, r io.Reader, opts Options, fn func(ParsedItem) error) ([]TableStats, error) {
	switch format {
	case FormatNDJSON:
		st, err := parseNDJSON(r, fn)
		return []TableStats{st}, err
	case FormatJSON:
		st, err := parseJSONArray(r, fn)
		return []TableStats{st}, err
	case FormatSQL:
		return parseSQL(r, opts, fn)
	case FormatCSV:
		st, err := parseCSV(r, fn)
		return []TableStats{st}, err
	default:
		return nil, fmt.Errorf("unsupported format %q", format)
	}
}

func stopOK(err error) error {
	if errors.Is(err, errStop) {
		return nil
	}

	return err
}

// ---- CSV ------------------------------------------------------------------

// detectCSVDelimiter picks the candidate that occurs most in the header.
func detectCSVDelimiter(header string) rune {
	best, bestN := ',', strings.Count(header, ",")

	for _, d := range []rune{'\t', ';', '|'} {
		if n := strings.Count(header, string(d)); n > bestN {
			best, bestN = d, n
		}
	}

	return best
}

func parseCSV(r io.Reader, fn func(ParsedItem) error) (TableStats, error) {
	st := TableStats{Name: "rows"}
	br := bufio.NewReaderSize(r, 1<<20)

	first, err := br.ReadString('\n')
	if err != nil && !errors.Is(err, io.EOF) {
		return st, fmt.Errorf("reading the first line: %w", err)
	}

	first = strings.TrimPrefix(first, "\ufeff")
	headerLine := strings.TrimSpace(first)

	if strings.HasPrefix(headerLine, "#") {
		headerLine = strings.TrimSpace(headerLine[1:])
	}

	cr := csv.NewReader(io.MultiReader(strings.NewReader(headerLine+"\n"), br))
	cr.Comma = detectCSVDelimiter(headerLine)
	cr.LazyQuotes = true
	cr.TrimLeadingSpace = true
	cr.FieldsPerRecord = -1 // rows may have more or fewer fields than the header

	header, err := cr.Read()
	if err != nil {
		if errors.Is(err, io.EOF) {
			return st, nil
		}

		return st, fmt.Errorf("reading the header: %w", err)
	}

	m := mapColumns(header)

	var pending [][]string

	if m.known() {
		st.Columns = header
		if m.hash >= 0 {
			st.HashColumn = header[m.hash]
		} else {
			st.HashColumn = header[m.magnet]
		}
	} else {
		// No header: the first line is data.
		pending = append(pending, header)
	}

	get := func(rec []string) func(int) rowValue {
		return func(i int) rowValue {
			if i >= 0 && i < len(rec) {
				return rowValue{text: strings.TrimSpace(rec[i])}
			}

			return rowValue{null: true}
		}
	}

	emit := func(rec []string) error {
		var (
			item ParsedItem
			ok   bool
		)

		if m.known() {
			item, ok = itemFromRow(m, get(rec))
		} else {
			vals := make([]rowValue, len(rec))
			for i, f := range rec {
				vals[i] = rowValue{text: strings.TrimSpace(f)}
			}

			item, ok = itemFromUnknownRow(vals)
		}

		if !ok {
			st.Bad++
			return nil
		}

		st.Rows++
		item.Table = st.Name

		return fn(item)
	}

	for _, rec := range pending {
		if err := emit(rec); err != nil {
			return st, stopOK(err)
		}
	}

	for {
		rec, err := cr.Read()
		if errors.Is(err, io.EOF) {
			return st, nil
		}

		if err != nil {
			var pe *csv.ParseError
			if errors.As(err, &pe) {
				st.Bad++
				continue
			}

			return st, err
		}

		if err := emit(rec); err != nil {
			return st, stopOK(err)
		}
	}
}

// ---- JSON -----------------------------------------------------------------

const maxJSONLine = 16 << 20

// readLine returns one line; lines longer than maxJSONLine are skipped
// whole and reported as too long.
func readLine(br *bufio.Reader) ([]byte, bool, error) {
	var (
		line    []byte
		tooLong bool
	)

	for {
		chunk, err := br.ReadSlice('\n')
		if !tooLong {
			if len(line)+len(chunk) > maxJSONLine {
				tooLong, line = true, nil
			} else {
				line = append(line, chunk...)
			}
		}

		if errors.Is(err, bufio.ErrBufferFull) {
			continue
		}

		return line, tooLong, err
	}
}

func itemFromObject(obj map[string]any) (ParsedItem, bool) {
	keys := make([]string, 0, len(obj))
	vals := make([]rowValue, 0, len(obj))

	for k, v := range obj {
		keys = append(keys, k)

		switch x := v.(type) {
		case nil:
			vals = append(vals, rowValue{null: true})
		case string:
			vals = append(vals, rowValue{text: x})
		case float64:
			vals = append(vals, rowValue{text: fmt.Sprintf("%.0f", x)})
		case bool:
			vals = append(vals, rowValue{text: fmt.Sprint(x)})
		default:
			b, _ := json.Marshal(x)
			vals = append(vals, rowValue{text: string(b)})
		}
	}

	m := mapColumns(keys)
	if !m.known() {
		return itemFromUnknownRow(vals)
	}

	return itemFromRow(m, func(i int) rowValue {
		if i >= 0 && i < len(vals) {
			return vals[i]
		}

		return rowValue{null: true}
	})
}

func parseNDJSON(r io.Reader, fn func(ParsedItem) error) (TableStats, error) {
	st := TableStats{Name: "rows"}
	br := bufio.NewReaderSize(r, 1<<20)

	for {
		line, tooLong, err := readLine(br)

		line = bytes.TrimSpace(bytes.TrimPrefix(line, utf8BOM))
		if tooLong {
			st.Bad++
		} else if len(line) > 0 {
			var obj map[string]any
			if json.Unmarshal(line, &obj) != nil {
				st.Bad++
			} else if item, ok := itemFromObject(obj); ok {
				st.Rows++
				item.Table = st.Name

				if ferr := fn(item); ferr != nil {
					return st, stopOK(ferr)
				}
			} else {
				st.Bad++
			}
		}

		if err != nil {
			if errors.Is(err, io.EOF) {
				return st, nil
			}

			return st, err
		}
	}
}

func parseJSONArray(r io.Reader, fn func(ParsedItem) error) (TableStats, error) {
	st := TableStats{Name: "rows"}
	dec := json.NewDecoder(r)

	if _, err := dec.Token(); err != nil { // [
		return st, err
	}

	for dec.More() {
		var obj map[string]any
		if err := dec.Decode(&obj); err != nil {
			return st, err
		}

		item, ok := itemFromObject(obj)
		if !ok {
			st.Bad++
			continue
		}

		st.Rows++
		item.Table = st.Name

		if err := fn(item); err != nil {
			return st, stopOK(err)
		}
	}

	return st, nil
}

// ---- SQL ------------------------------------------------------------------

func parseSQL(r io.Reader, opts Options, fn func(ParsedItem) error) ([]TableStats, error) {
	tables := map[string]*TableStats{}

	var order []string

	maps := map[string]columnMap{}

	err := newSQLReader(r).Each(func(row sqlRow) error {
		key := strings.ToLower(row.Table)

		st, ok := tables[key]
		if !ok {
			st = &TableStats{Name: row.Table, Columns: row.Columns}
			tables[key] = st
			order = append(order, key)

			m := mapColumns(row.Columns)
			maps[key] = m

			switch {
			case m.hash >= 0:
				st.HashColumn = row.Columns[m.hash]
			case m.magnet >= 0:
				st.HashColumn = row.Columns[m.magnet]
			}
		}

		// INSERTs into one table may list their columns in different orders.
		colsKey := key + "\x00" + strings.Join(row.Columns, "\x00")

		m, ok := maps[colsKey]
		if !ok {
			m = mapColumns(row.Columns)
			maps[colsKey] = m
		}

		var (
			item ParsedItem
			ok2  bool
		)

		if m.known() {
			item, ok2 = itemFromRow(m, func(i int) rowValue {
				if i >= 0 && i < len(row.Values) {
					v := row.Values[i]
					return rowValue{text: v.Text, binary: v.Binary, null: v.Null}
				}

				return rowValue{null: true}
			})
		} else {
			vals := make([]rowValue, len(row.Values))
			for i, v := range row.Values {
				vals[i] = rowValue{text: v.Text, binary: v.Binary, null: v.Null}
			}

			item, ok2 = itemFromUnknownRow(vals)
		}

		if !ok2 {
			st.Bad++
			return nil
		}

		st.Rows++

		if opts.Table != "" && !strings.EqualFold(opts.Table, row.Table) {
			return nil
		}

		item.Table = row.Table

		return fn(item)
	})

	out := make([]TableStats, 0, len(order))
	for _, k := range order {
		out = append(out, *tables[k])
	}

	return out, stopOK(err)
}

// cleanText makes a name safe for Postgres: no NUL bytes, valid UTF-8.
func cleanText(s string) string {
	if strings.IndexByte(s, 0) >= 0 {
		s = strings.ReplaceAll(s, "\x00", "")
	}

	if !utf8.ValidString(s) {
		s = strings.ToValidUTF8(s, "")
	}

	return s
}
