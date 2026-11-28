package dbimport

import (
	"strings"
)

// Analysis summarises an upload before it is imported. For large text
// files it reads only the first rows and estimates the rest.
type Analysis struct {
	Format     Format         `json:"format"`
	Tables     []TableStats   `json:"tables"`
	Table      string         `json:"table"`      // the table that will be imported
	Rows       int64          `json:"rows"`       // rows with an info hash read (in Table)
	Bad        int64          `json:"bad"`        // rows without a usable info hash
	Complete   bool           `json:"complete"`   // the whole file was read
	Estimated  int64          `json:"estimated"`  // estimated rows in the whole file
	Categories map[string]int `json:"categories"` // content type -> rows, from what was read
	Samples    []SampleRow    `json:"samples"`
}

// SampleRow is one row shown in the preview.
type SampleRow struct {
	InfoHash string `json:"infoHash"`
	Name     string `json:"name"`
	Size     uint   `json:"size"`
	Category string `json:"category"`
}

const (
	analysisRowLimit = 200000
	sampleRows       = 8
)

func categoryKey(item ParsedItem) string {
	if item.ContentType.Valid {
		return string(item.ContentType.ContentType)
	}

	return "unknown"
}

// analyze reads the start of the upload and fills in its Analysis. With no
// table chosen, the table with the most torrents is used.
func (s uploadStore) analyze(u Upload, table string) (Analysis, error) {
	if u.Format == FormatSQLite {
		return s.analyzeSQLite(u, table)
	}

	var tables []TableStats

	if u.Format == FormatSQL {
		// First pass: which tables hold torrents?
		var n int64

		st, err := s.read(u, Options{}, func(ParsedItem) error {
			n++
			if n >= analysisRowLimit {
				return errStop
			}

			return nil
		})
		if err != nil {
			return Analysis{Format: u.Format}, err
		}

		tables = st.tables

		if table == "" {
			var best TableStats
			for _, t := range tables {
				if t.Rows > best.Rows {
					best = t
				}
			}

			table = best.Name
		}
	}

	a := Analysis{Format: u.Format, Table: table, Categories: map[string]int{}}

	var seen int64

	st, err := s.read(u, Options{Table: table}, func(item ParsedItem) error {
		seen++
		a.Categories[categoryKey(item)]++

		if len(a.Samples) < sampleRows {
			a.Samples = append(a.Samples, SampleRow{
				InfoHash: item.InfoHash, Name: cleanText(item.Name), Size: item.Size, Category: categoryKey(item),
			})
		}

		if seen >= analysisRowLimit {
			return errStop
		}

		return nil
	})
	if err != nil {
		return a, err
	}

	if tables == nil {
		tables = st.tables
	}

	a.Tables = tables
	a.Complete = seen < analysisRowLimit
	a.Rows = seen

	for _, t := range st.tables {
		if a.Table == "" || strings.EqualFold(t.Name, a.Table) {
			a.Table = t.Name
			a.Bad = t.Bad
		}
	}

	a.Estimated = a.Rows
	if !a.Complete && st.bytesRead > 0 && u.Size > st.bytesRead {
		a.Estimated = a.Rows * u.Size / st.bytesRead
	}

	return a, nil
}

type readResult struct {
	tables    []TableStats
	bytesRead int64
}

func (s uploadStore) read(u Upload, opts Options, fn func(ParsedItem) error) (readResult, error) {
	f, plain, n, err := s.open(u)
	if err != nil {
		return readResult{}, err
	}
	defer f.Close()

	tables, err := ParseStream(u.Format, plain, opts, fn)

	return readResult{tables: tables, bytesRead: n.Load()}, err
}

func (s uploadStore) analyzeSQLite(u Upload, table string) (Analysis, error) {
	a := Analysis{Format: u.Format, Table: table, Categories: map[string]int{}}

	tables, err := SQLiteTables(s.dataPath(u.ID))
	if err != nil {
		return a, err
	}

	if a.Table == "" {
		a.Table = tables[0].Name
	}

	var seen int64

	st, err := ParseSQLite(s.dataPath(u.ID), Options{Table: a.Table}, func(item ParsedItem) error {
		seen++
		a.Categories[categoryKey(item)]++

		if len(a.Samples) < sampleRows {
			a.Samples = append(a.Samples, SampleRow{
				InfoHash: item.InfoHash, Name: cleanText(item.Name), Size: item.Size, Category: categoryKey(item),
			})
		}

		if seen >= analysisRowLimit {
			return errStop
		}

		return nil
	})
	if err != nil {
		return a, err
	}

	a.Tables = tables
	a.Rows, a.Bad = seen, st[0].Bad
	a.Complete = seen < analysisRowLimit

	for _, t := range tables {
		if strings.EqualFold(t.Name, a.Table) {
			a.Estimated = t.Rows
		}
	}

	return a, nil
}
