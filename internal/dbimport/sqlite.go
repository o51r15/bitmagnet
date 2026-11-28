package dbimport

import (
	"crypto/sha1"
	"database/sql"
	"encoding/hex"
	"fmt"
	"sort"
	"strings"

	"github.com/anacrolix/torrent/bencode"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	_ "modernc.org/sqlite"
)

// FormatSQLite identifies a SQLite database file.
const FormatSQLite Format = "sqlite"

const sqliteMagic = "SQLite format 3\x00"

// IsSQLite checks the SQLite file header.
func IsSQLite(data []byte) bool {
	return len(data) >= 16 && string(data[:16]) == sqliteMagic
}

func quoteIdent(s string) string { return `"` + strings.ReplaceAll(s, `"`, `""`) + `"` }

type sqliteColumn struct {
	name    string
	colType string
}

func sqliteColumns(db *sql.DB, table string) []sqliteColumn {
	rows, err := db.Query("PRAGMA table_info(" + quoteIdent(table) + ")")
	if err != nil {
		return nil
	}
	defer rows.Close()

	var cols []sqliteColumn

	for rows.Next() {
		var (
			cid, notNull, pk int
			name, ct         string
			dflt             sql.NullString
		)

		if rows.Scan(&cid, &name, &ct, &notNull, &dflt, &pk) == nil {
			cols = append(cols, sqliteColumn{name: name, colType: ct})
		}
	}

	return cols
}

// sqliteTable is a table that can be imported, with how to read it.
type sqliteTable struct {
	TableStats
	cols []string
	m    columnMap
	// torrent-file mode (The Pirate Bay dumps): metadata joined to a table of
	// .torrent files, the hash computed from each file
	blobTable, blobCol, catTable string
}

func sqliteTables(db *sql.DB) ([]sqliteTable, error) {
	rows, err := db.Query("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'")
	if err != nil {
		return nil, err
	}

	var names []string

	for rows.Next() {
		var n string
		if rows.Scan(&n) == nil {
			names = append(names, n)
		}
	}

	rows.Close()

	var (
		out                []sqliteTable
		blobTable, blobCol string
		catTable           string
	)

	for _, name := range names {
		cols := sqliteColumns(db, name)
		colNames := make([]string, len(cols))

		for i, c := range cols {
			colNames[i] = c.name

			if strings.EqualFold(c.name, "file") && strings.Contains(strings.ToUpper(c.colType), "BLOB") {
				blobTable, blobCol = name, c.name
			}
		}

		if len(cols) == 2 && findIn([]string{normColumn(cols[0].name), normColumn(cols[1].name)}, []string{"id"}) >= 0 &&
			findIn([]string{normColumn(cols[0].name), normColumn(cols[1].name)}, []string{"title"}) >= 0 {
			catTable = name
		}

		m := mapColumns(colNames)
		if !m.known() {
			continue
		}

		t := sqliteTable{TableStats: TableStats{Name: name, Columns: colNames}, cols: colNames, m: m}
		if m.hash >= 0 {
			t.HashColumn = colNames[m.hash]
		} else {
			t.HashColumn = colNames[m.magnet]
		}

		_ = db.QueryRow("SELECT count(*) FROM " + quoteIdent(name)).Scan(&t.Rows)
		out = append(out, t)
	}

	// The Pirate Bay layout: no hash column anywhere, but a table of .torrent
	// files and a metadata table with titles.
	if len(out) == 0 && blobTable != "" {
		for _, name := range names {
			if name == blobTable || name == catTable {
				continue
			}

			cols := sqliteColumns(db, name)
			colNames := make([]string, len(cols))

			for i, c := range cols {
				colNames[i] = c.name
			}

			m := mapColumns(colNames)
			if m.name < 0 {
				continue
			}

			t := sqliteTable{
				TableStats: TableStats{Name: name, Columns: colNames, HashColumn: blobTable + "." + blobCol},
				cols:       colNames, m: m, blobTable: blobTable, blobCol: blobCol, catTable: catTable,
			}
			_ = db.QueryRow("SELECT count(*) FROM " + quoteIdent(name)).Scan(&t.Rows)
			out = append(out, t)
		}
	}

	if len(out) == 0 {
		return nil, fmt.Errorf("no table with an info hash column, magnet links or .torrent files was found")
	}

	// Most rows first: the likely torrent table.
	sort.SliceStable(out, func(i, j int) bool { return out[i].Rows > out[j].Rows })

	return out, nil
}

func openSQLite(path string) (*sql.DB, error) {
	return sql.Open("sqlite", "file:"+path+"?mode=ro")
}

// SQLiteTables lists the importable tables, the likeliest first.
func SQLiteTables(path string) ([]TableStats, error) {
	db, err := openSQLite(path)
	if err != nil {
		return nil, err
	}
	defer db.Close()

	ts, err := sqliteTables(db)

	out := make([]TableStats, len(ts))
	for i, t := range ts {
		out[i] = t.TableStats
	}

	return out, err
}

// ParseSQLite reads one table (opts.Table, or the likeliest) of a SQLite file.
func ParseSQLite(path string, opts Options, fn func(ParsedItem) error) ([]TableStats, error) {
	db, err := openSQLite(path)
	if err != nil {
		return nil, fmt.Errorf("opening the SQLite file: %w", err)
	}
	defer db.Close()

	tables, err := sqliteTables(db)
	if err != nil {
		return nil, err
	}

	t := tables[0]

	if opts.Table != "" {
		found := false

		for _, c := range tables {
			if strings.EqualFold(c.Name, opts.Table) {
				t, found = c, true
				break
			}
		}

		if !found {
			return nil, fmt.Errorf("table %q was not found in the file", opts.Table)
		}
	}

	st := t.TableStats
	st.Rows, st.Bad = 0, 0

	if t.blobTable != "" {
		err = parseSQLiteTorrentFiles(db, t, &st, fn)
	} else {
		err = parseSQLiteTable(db, t, &st, fn)
	}

	return []TableStats{st}, stopOK(err)
}

func sqliteValue(v any) rowValue {
	switch x := v.(type) {
	case nil:
		return rowValue{null: true}
	case []byte:
		return rowValue{text: string(x), binary: append([]byte(nil), x...)}
	case string:
		return rowValue{text: x}
	case int64:
		return rowValue{text: fmt.Sprint(x)}
	case float64:
		return rowValue{text: fmt.Sprintf("%.0f", x)}
	default:
		return rowValue{text: fmt.Sprint(x)}
	}
}

func parseSQLiteTable(db *sql.DB, t sqliteTable, st *TableStats, fn func(ParsedItem) error) error {
	quoted := make([]string, len(t.cols))
	for i, c := range t.cols {
		quoted[i] = quoteIdent(c)
	}

	rows, err := db.Query("SELECT " + strings.Join(quoted, ", ") + " FROM " + quoteIdent(t.Name))
	if err != nil {
		return fmt.Errorf("reading table %s: %w", t.Name, err)
	}
	defer rows.Close()

	raw := make([]any, len(t.cols))
	dest := make([]any, len(t.cols))

	for i := range raw {
		dest[i] = &raw[i]
	}

	for rows.Next() {
		if err := rows.Scan(dest...); err != nil {
			st.Bad++
			continue
		}

		item, ok := itemFromRow(t.m, func(i int) rowValue {
			if i < 0 || i >= len(raw) {
				return rowValue{null: true}
			}

			v := sqliteValue(raw[i])
			if t.m.hash != i {
				v.binary = nil // only the hash column is read as binary
			}

			return v
		})
		if !ok {
			st.Bad++
			continue
		}

		st.Rows++
		item.Table = t.Name

		if err := fn(item); err != nil {
			return err
		}
	}

	return rows.Err()
}

// parseSQLiteTorrentFiles joins the metadata table to the .torrent files by
// id and computes each info hash.
func parseSQLiteTorrentFiles(db *sql.DB, t sqliteTable, st *TableStats, fn func(ParsedItem) error) error {
	catLookup := map[int]string{}

	if t.catTable != "" {
		if rows, err := db.Query("SELECT id, title FROM " + quoteIdent(t.catTable)); err == nil {
			for rows.Next() {
				var (
					id    int
					title string
				)

				if rows.Scan(&id, &title) == nil {
					catLookup[id] = title
				}
			}

			rows.Close()
		}
	}

	col := func(i int) string {
		if i < 0 {
			return "NULL"
		}

		return "m." + quoteIdent(t.cols[i])
	}

	q := fmt.Sprintf("SELECT b.%s, %s, %s, %s, %s FROM %s m JOIN %s b ON m.id = b.id",
		quoteIdent(t.blobCol), col(t.m.name), col(t.m.size), col(t.m.cat), col(t.m.date),
		quoteIdent(t.Name), quoteIdent(t.blobTable))

	rows, err := db.Query(q)
	if err != nil {
		return fmt.Errorf("reading .torrent files: %w", err)
	}
	defer rows.Close()

	for rows.Next() {
		var (
			file                []byte
			name, size, cat, dt any
		)

		if err := rows.Scan(&file, &name, &size, &cat, &dt); err != nil {
			st.Bad++
			continue
		}

		hash := infoHashOfTorrentFile(file)
		if hash == "" {
			st.Bad++
			continue
		}

		item := ParsedItem{InfoHash: hash, Table: t.Name}
		item.Name = sqliteValue(name).text
		item.Size = parseSize(sqliteValue(size).text)
		item.PublishedAt = parseDateFlexible(sqliteValue(dt).text)

		if c := sqliteValue(cat); !c.null {
			var id int
			if _, err := fmt.Sscanf(c.text, "%d", &id); err == nil && id > 0 {
				item.ContentType = parseTPBCategory(id, catLookup[id])
			} else {
				item.ContentType = parseContentType(c.text)
			}
		}

		st.Rows++

		if err := fn(item); err != nil {
			return err
		}
	}

	return rows.Err()
}

// infoHashOfTorrentFile hashes the info dictionary exactly as stored in a
// .torrent file. A bare info dictionary (no "info" key) is hashed whole.
func infoHashOfTorrentFile(data []byte) string {
	if len(data) == 0 {
		return ""
	}

	var meta struct {
		Info bencode.Bytes `bencode:"info"`
	}

	if err := bencode.Unmarshal(data, &meta); err == nil && len(meta.Info) > 0 {
		h := sha1.Sum(meta.Info)
		return hex.EncodeToString(h[:])
	}

	var info struct {
		Pieces string `bencode:"pieces"`
		Name   string `bencode:"name"`
	}

	if err := bencode.Unmarshal(data, &info); err == nil && info.Pieces != "" {
		h := sha1.Sum(data)
		return hex.EncodeToString(h[:])
	}

	return ""
}

// parseTPBCategory maps The Pirate Bay category ids to content types.
// 100s audio, 200s video, 300s applications, 400s games, 500s porn, 600s other.
func parseTPBCategory(id int, title string) model.NullContentType {
	ct := func(t model.ContentType) model.NullContentType { return model.NewNullContentType(t) }

	switch id / 100 {
	case 1:
		if id == 102 {
			return ct(model.ContentTypeAudiobook)
		}

		return ct(model.ContentTypeMusic)
	case 2:
		if id == 205 || id == 208 {
			return ct(model.ContentTypeTvShow)
		}

		return ct(model.ContentTypeMovie)
	case 3:
		return ct(model.ContentTypeSoftware)
	case 4:
		return ct(model.ContentTypeGame)
	case 5:
		return ct(model.ContentTypeXxx)
	case 6:
		switch id {
		case 601:
			return ct(model.ContentTypeEbook)
		case 602:
			return ct(model.ContentTypeComic)
		}
	}

	if title != "" {
		return parseContentType(title)
	}

	return model.NullContentType{}
}
