package dbimport

import (
	"bufio"
	"errors"
	"io"
	"strings"
	"unicode"
)

// sqlReader streams a SQL dump (mysqldump, pg_dump, phpMyAdmin, sqlite .dump)
// statement by statement, without line-length limits. It understands
// INSERT ... VALUES, COPY ... FROM stdin, and CREATE TABLE (for column names
// of INSERTs that do not list them). Everything else is skipped.
type sqlReader struct {
	r *bufio.Reader
	// pg: backslashes in '...' are literal (standard_conforming_strings).
	pg bool
	// columns from CREATE TABLE, by lower-case table name
	columns map[string][]string
}

// sqlRow is one row of values from an INSERT or COPY.
type sqlRow struct {
	Table   string
	Columns []string // nil when unknown
	Values  []sqlValue
}

// sqlValue is a parsed literal. Binary values keep their raw bytes.
type sqlValue struct {
	Text   string
	Null   bool
	Quoted bool
	Binary []byte // from 0x.., X'..', _binary '..'
}

const maxSQLValue = 64 << 20 // values larger than this are truncated

func newSQLReader(r io.Reader) *sqlReader {
	return &sqlReader{r: bufio.NewReaderSize(r, 1<<20), columns: map[string][]string{}}
}

func (s *sqlReader) peek() (rune, error) {
	b, err := s.r.Peek(1)
	if err != nil {
		return 0, err
	}

	return rune(b[0]), nil
}

func (s *sqlReader) next() (byte, error) { return s.r.ReadByte() }

// skipSpaceAndComments skips whitespace, -- and # line comments and /* */ blocks.
func (s *sqlReader) skipSpaceAndComments() error {
	for {
		b, err := s.r.Peek(2)
		if len(b) == 0 {
			return err
		}

		switch {
		case b[0] == ' ' || b[0] == '\t' || b[0] == '\n' || b[0] == '\r' || b[0] == '\f':
			_, _ = s.r.ReadByte()
		case b[0] == '#' || (len(b) == 2 && b[0] == '-' && b[1] == '-'):
			line, rerr := s.r.ReadString('\n')
			if strings.Contains(line, "PostgreSQL database dump") {
				s.pg = true
			}

			if rerr != nil {
				return rerr
			}
		case len(b) == 2 && b[0] == '/' && b[1] == '*':
			_, _ = s.r.Discard(2)
			if err := s.skipBlockComment(); err != nil {
				return err
			}
		default:
			return nil
		}
	}
}

func (s *sqlReader) skipBlockComment() error {
	var prev byte

	for {
		c, err := s.next()
		if err != nil {
			return err
		}

		if prev == '*' && c == '/' {
			return nil
		}

		prev = c
	}
}

// word reads an identifier or keyword (letters, digits, _ and $).
func (s *sqlReader) word() (string, error) {
	var sb strings.Builder

	for {
		r, err := s.peek()
		if err != nil {
			if sb.Len() > 0 && errors.Is(err, io.EOF) {
				return sb.String(), nil
			}

			return sb.String(), err
		}

		if r == '_' || r == '$' || r >= 0x80 || unicode.IsLetter(r) || unicode.IsDigit(r) {
			_, _ = s.next()
			sb.WriteByte(byte(r))

			continue
		}

		return sb.String(), nil
	}
}

// identifier reads a possibly quoted, possibly schema-qualified name and
// returns its last part.
func (s *sqlReader) identifier() (string, error) {
	var last string

	for {
		if err := s.skipSpaceAndComments(); err != nil {
			return last, err
		}

		r, err := s.peek()
		if err != nil {
			return last, err
		}

		switch r {
		case '`', '"', '[':
			_, _ = s.next()

			closer := byte(r)
			if r == '[' {
				closer = ']'
			}

			var sb strings.Builder

			for {
				c, err := s.next()
				if err != nil {
					return sb.String(), err
				}

				if c == closer {
					if p, _ := s.peek(); byte(p) == closer && closer != ']' {
						_, _ = s.next()
						sb.WriteByte(c)

						continue
					}

					break
				}

				sb.WriteByte(c)
			}

			last = sb.String()
		default:
			w, err := s.word()
			if err != nil && !errors.Is(err, io.EOF) {
				return w, err
			}

			last = w
		}

		if r, err := s.peek(); err == nil && r == '.' {
			_, _ = s.next()
			continue
		}

		return last, nil
	}
}

// skipStatement reads to the ';' that ends the current statement, honouring
// quotes and comments. Returns io.EOF at the end of input.
func (s *sqlReader) skipStatement() error {
	for {
		c, err := s.next()
		if err != nil {
			return err
		}

		switch c {
		case ';':
			return nil
		case '\'':
			if _, err := s.quoted('\''); err != nil {
				return err
			}
		case '"', '`':
			if err := s.skipUntil(c); err != nil {
				return err
			}
		case '-':
			if p, _ := s.peek(); p == '-' {
				if _, err := s.r.ReadString('\n'); err != nil {
					return err
				}
			}
		case '/':
			if p, _ := s.peek(); p == '*' {
				_, _ = s.next()
				if err := s.skipBlockComment(); err != nil {
					return err
				}
			}
		}
	}
}

func (s *sqlReader) skipUntil(closer byte) error {
	for {
		c, err := s.next()
		if err != nil {
			return err
		}

		if c == closer {
			return nil
		}
	}
}

// quoted reads a '...' string after its opening quote. In MySQL style a
// backslash escapes the next character; ” is a quote in both styles.
func (s *sqlReader) quoted(q byte) ([]byte, error) {
	var buf []byte

	for {
		c, err := s.next()
		if err != nil {
			return buf, err
		}

		switch {
		case c == q:
			if p, _ := s.peek(); byte(p) == q {
				_, _ = s.next()
				buf = appendCapped(buf, q)

				continue
			}

			return buf, nil
		case c == '\\' && !s.pg:
			e, err := s.next()
			if err != nil {
				return buf, err
			}

			buf = appendCapped(buf, unescapeMySQL(e))
		default:
			buf = appendCapped(buf, c)
		}
	}
}

func appendCapped(buf []byte, c byte) []byte {
	if len(buf) >= maxSQLValue {
		return buf
	}

	return append(buf, c)
}

func unescapeMySQL(e byte) byte {
	switch e {
	case '0':
		return 0
	case 'n':
		return '\n'
	case 'r':
		return '\r'
	case 't':
		return '\t'
	case 'Z':
		return 26
	case 'b':
		return '\b'
	default:
		return e
	}
}

// columnList reads "(a, b, c)" after its opening paren.
func (s *sqlReader) columnList() ([]string, error) {
	var cols []string

	for {
		name, err := s.identifier()
		if err != nil {
			return cols, err
		}

		cols = append(cols, name)

		if err := s.skipSpaceAndComments(); err != nil {
			return cols, err
		}

		c, err := s.next()
		if err != nil {
			return cols, err
		}

		if c == ')' {
			return cols, nil
		}

		if c != ',' {
			return cols, errors.New("bad column list")
		}
	}
}

// value reads one literal inside a VALUES tuple.
func (s *sqlReader) value() (sqlValue, error) {
	if err := s.skipSpaceAndComments(); err != nil {
		return sqlValue{}, err
	}

	r, err := s.peek()
	if err != nil {
		return sqlValue{}, err
	}

	switch {
	case r == '\'':
		_, _ = s.next()
		b, err := s.quoted('\'')

		return sqlValue{Text: string(b), Quoted: true}, err
	case r == '(':
		// expression in parens: keep it as text
		return s.rawValue()
	default:
		w, err := s.rawValue()
		if err != nil {
			return w, err
		}

		return s.literal(w)
	}
}

// literal resolves an unquoted token: NULL, 0x.., X'..', _binary '..', E'..'.
func (s *sqlReader) literal(v sqlValue) (sqlValue, error) {
	t := strings.TrimSpace(v.Text)
	lower := strings.ToLower(t)

	switch {
	case lower == "null":
		return sqlValue{Null: true}, nil
	case strings.HasPrefix(lower, "0x"):
		if b, ok := decodeHex(t[2:]); ok {
			return sqlValue{Text: t, Binary: b}, nil
		}
	case strings.HasPrefix(lower, "x'") && strings.HasSuffix(t, "'"):
		if b, ok := decodeHex(t[2 : len(t)-1]); ok {
			return sqlValue{Text: t, Binary: b}, nil
		}
	case strings.HasPrefix(lower, "_binary") || strings.HasPrefix(lower, "e'"):
		if i := strings.IndexByte(t, '\''); i >= 0 && strings.HasSuffix(t, "'") {
			inner := unescapeQuotedToken(t[i+1:len(t)-1], !s.pg || strings.HasPrefix(lower, "e'"))
			if strings.HasPrefix(lower, "_binary") {
				return sqlValue{Text: inner, Quoted: true, Binary: []byte(inner)}, nil
			}

			return sqlValue{Text: inner, Quoted: true}, nil
		}
	}

	return sqlValue{Text: t}, nil
}

func unescapeQuotedToken(s string, backslash bool) string {
	var b strings.Builder

	for i := 0; i < len(s); i++ {
		c := s[i]
		if c == '\'' && i+1 < len(s) && s[i+1] == '\'' {
			b.WriteByte('\'')
			i++

			continue
		}

		if backslash && c == '\\' && i+1 < len(s) {
			b.WriteByte(unescapeMySQL(s[i+1]))
			i++

			continue
		}

		b.WriteByte(c)
	}

	return b.String()
}

// rawValue reads an unquoted value up to ',' or ')' at depth 0, keeping any
// quoted parts (as in _binary '...' or X'..') intact.
func (s *sqlReader) rawValue() (sqlValue, error) {
	var sb strings.Builder

	depth := 0

	for {
		r, err := s.peek()
		if err != nil {
			return sqlValue{Text: sb.String()}, err
		}

		switch {
		case r == '\'':
			_, _ = s.next()
			b, err := s.quotedRaw()
			sb.WriteByte('\'')
			sb.Write(b)
			sb.WriteByte('\'')

			if err != nil {
				return sqlValue{Text: sb.String()}, err
			}

			continue
		case r == '(':
			depth++
		case r == ')' && depth > 0:
			depth--
		case (r == ',' || r == ')') && depth == 0:
			return sqlValue{Text: strings.TrimSpace(sb.String())}, nil
		}

		_, _ = s.next()

		if sb.Len() < maxSQLValue {
			sb.WriteByte(byte(r))
		}
	}
}

// quotedRaw reads a '...' string keeping its escapes as written.
func (s *sqlReader) quotedRaw() ([]byte, error) {
	var buf []byte

	for {
		c, err := s.next()
		if err != nil {
			return buf, err
		}

		if c == '\'' {
			if p, _ := s.peek(); p == '\'' {
				_, _ = s.next()
				buf = append(buf, '\'', '\'')

				continue
			}

			return buf, nil
		}

		if c == '\\' && !s.pg {
			e, err := s.next()
			if err != nil {
				return buf, err
			}

			buf = append(buf, c, e)

			continue
		}

		buf = appendCapped(buf, c)
	}
}

// tuples reads "(v, v), (v, v) ;" and calls fn per tuple.
func (s *sqlReader) tuples(table string, cols []string, fn func(sqlRow) error) error {
	for {
		if err := s.skipSpaceAndComments(); err != nil {
			return err
		}

		c, err := s.next()
		if err != nil {
			return err
		}

		switch c {
		case ';':
			return nil
		case ',':
			continue
		case '(':
		default:
			// ON DUPLICATE KEY UPDATE, RETURNING ...: skip to the end
			return s.skipStatement()
		}

		var vals []sqlValue

		for {
			v, err := s.value()
			if err != nil {
				return err
			}

			vals = append(vals, v)

			if err := s.skipSpaceAndComments(); err != nil {
				return err
			}

			d, err := s.next()
			if err != nil {
				return err
			}

			if d == ')' {
				break
			}

			if d != ',' {
				return errors.New("malformed VALUES tuple")
			}
		}

		if err := fn(sqlRow{Table: table, Columns: cols, Values: vals}); err != nil {
			return err
		}
	}
}

// copyRows reads pg_dump COPY data lines until "\.".
func (s *sqlReader) copyRows(table string, cols []string, fn func(sqlRow) error) error {
	// rest of the COPY statement line
	if _, err := s.r.ReadString('\n'); err != nil {
		return err
	}

	for {
		line, err := s.r.ReadString('\n')
		line = strings.TrimRight(line, "\r\n")

		if line == `\.` {
			return nil
		}

		if line != "" {
			fields := strings.Split(line, "\t")
			vals := make([]sqlValue, len(fields))

			for i, f := range fields {
				if f == `\N` {
					vals[i] = sqlValue{Null: true}
					continue
				}

				vals[i] = sqlValue{Text: unescapeCopy(f), Quoted: true}
			}

			if ferr := fn(sqlRow{Table: table, Columns: cols, Values: vals}); ferr != nil {
				return ferr
			}
		}

		if err != nil {
			return err
		}
	}
}

func unescapeCopy(s string) string {
	if !strings.Contains(s, `\`) {
		return s
	}

	var b strings.Builder

	for i := 0; i < len(s); i++ {
		if s[i] == '\\' && i+1 < len(s) {
			i++

			switch s[i] {
			case 't':
				b.WriteByte('\t')
			case 'n':
				b.WriteByte('\n')
			case 'r':
				b.WriteByte('\r')
			default:
				b.WriteByte(s[i])
			}

			continue
		}

		b.WriteByte(s[i])
	}

	return b.String()
}

var constraintWords = map[string]bool{
	"primary": true, "key": true, "unique": true, "constraint": true, "index": true,
	"foreign": true, "check": true, "fulltext": true, "spatial": true, "exclude": true, "like": true,
}

// createTable records the column names of a CREATE TABLE.
func (s *sqlReader) createTable() error {
	w, err := s.identifier() // TABLE or TEMPORARY ...
	if err != nil {
		return err
	}

	for strings.EqualFold(w, "temporary") || strings.EqualFold(w, "temp") || strings.EqualFold(w, "unlogged") {
		if w, err = s.identifier(); err != nil {
			return err
		}
	}

	if !strings.EqualFold(w, "table") {
		return s.skipStatement()
	}

	name, err := s.identifier()
	if err != nil {
		return err
	}

	for strings.EqualFold(name, "if") || strings.EqualFold(name, "not") || strings.EqualFold(name, "exists") {
		if name, err = s.identifier(); err != nil {
			return err
		}
	}

	if err := s.skipSpaceAndComments(); err != nil {
		return err
	}

	if r, _ := s.peek(); r != '(' {
		return s.skipStatement()
	}

	_, _ = s.next()

	var cols []string

	for {
		col, err := s.identifier()
		if err != nil {
			return err
		}

		if col != "" && !constraintWords[strings.ToLower(col)] {
			cols = append(cols, col)
		}

		// skip the rest of this column definition
		depth := 0

		for {
			c, err := s.next()
			if err != nil {
				return err
			}

			switch c {
			case '\'':
				if _, err := s.quoted('\''); err != nil {
					return err
				}
			case '(':
				depth++
			case ')':
				if depth == 0 {
					s.columns[strings.ToLower(name)] = cols
					return s.skipStatement()
				}

				depth--
			case ',':
				if depth == 0 {
					goto nextColumn
				}
			}
		}
	nextColumn:
	}
}

// insert parses INSERT [IGNORE] [INTO] name [(cols)] VALUES ...
func (s *sqlReader) insert(fn func(sqlRow) error) error {
	name, err := s.identifier()
	if err != nil {
		return err
	}

	for strings.EqualFold(name, "ignore") || strings.EqualFold(name, "into") ||
		strings.EqualFold(name, "low_priority") || strings.EqualFold(name, "delayed") || strings.EqualFold(name, "or") ||
		strings.EqualFold(name, "replace") {
		if name, err = s.identifier(); err != nil {
			return err
		}
	}

	if err := s.skipSpaceAndComments(); err != nil {
		return err
	}

	var cols []string

	if r, _ := s.peek(); r == '(' {
		_, _ = s.next()

		if cols, err = s.columnList(); err != nil {
			return err
		}
	} else {
		cols = s.columns[strings.ToLower(name)]
	}

	kw, err := s.identifier()
	if err != nil {
		return err
	}

	if !strings.EqualFold(kw, "values") {
		return s.skipStatement() // INSERT ... SELECT
	}

	return s.tuples(name, cols, fn)
}

// copyStmt parses COPY name [(cols)] FROM stdin;
func (s *sqlReader) copyStmt(fn func(sqlRow) error) error {
	name, err := s.identifier()
	if err != nil {
		return err
	}

	if err := s.skipSpaceAndComments(); err != nil {
		return err
	}

	var cols []string

	if r, _ := s.peek(); r == '(' {
		_, _ = s.next()

		if cols, err = s.columnList(); err != nil {
			return err
		}
	} else {
		cols = s.columns[strings.ToLower(name)]
	}

	from, _ := s.identifier()
	src, _ := s.identifier()

	if !strings.EqualFold(from, "from") || !strings.EqualFold(src, "stdin") {
		return s.skipStatement()
	}

	// the statement ends with ';' on the same line; data starts on the next
	return s.copyRows(name, cols, fn)
}

// Each calls fn for every data row in the dump. A non-nil error from fn stops
// the read and is returned.
func (s *sqlReader) Each(fn func(sqlRow) error) error {
	for {
		if err := s.skipSpaceAndComments(); err != nil {
			return eofOK(err)
		}

		kw, err := s.word()
		if err != nil && !errors.Is(err, io.EOF) {
			return err
		}

		if kw == "" {
			// stray punctuation
			if _, err := s.next(); err != nil {
				return eofOK(err)
			}

			continue
		}

		switch strings.ToLower(kw) {
		case "insert", "replace":
			err = s.insert(fn)
		case "copy":
			err = s.copyStmt(fn)
		case "create":
			err = s.createTable()
		case "set":
			line, rerr := s.r.ReadString(';')
			if strings.Contains(strings.ToLower(line), "standard_conforming_strings") {
				s.pg = strings.Contains(strings.ToLower(line), "on")
			}

			err = rerr
		default:
			err = s.skipStatement()
		}

		if err != nil {
			return eofOK(err)
		}
	}
}

func eofOK(err error) error {
	if errors.Is(err, io.EOF) {
		return nil
	}

	return err
}
