package dbimport

import (
	"encoding/base64"
	"encoding/hex"
	"strings"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

const (
	h1 = "0123456789abcdef0123456789abcdef01234567"
	h2 = "89abcdef0123456789abcdef0123456789abcdef"
)

func b64(t *testing.T, hexHash string, raw bool) string {
	t.Helper()

	b, err := hex.DecodeString(hexHash)
	if err != nil {
		t.Fatal(err)
	}

	if raw {
		return base64.RawStdEncoding.EncodeToString(b)
	}

	return base64.StdEncoding.EncodeToString(b)
}

func TestDetectFormat(t *testing.T) {
	cases := map[string]Format{
		"info_hash,name\n" + h1 + ",x":                   FormatCSV,
		"":                                                FormatCSV,
		`{"InfoHash":"` + h1 + `"}`:                       FormatNDJSON,
		"  \n{\"InfoHash\":\"x\"}":                        FormatNDJSON,
		"INSERT INTO t VALUES (1)":                        FormatSQL,
		"insert into t values (1)":                        FormatSQL,
		"CREATE TABLE t (x int);":                         FormatSQL,
		"-- MySQL dump":                                   FormatSQL,
		"BEGIN;":                                          FormatSQL,
		"SQLite format 3\x00" + strings.Repeat("\x00", 8): FormatSQLite,
	}

	for in, want := range cases {
		if got := DetectFormat([]byte(in)); got != want {
			t.Errorf("DetectFormat(%q) = %s, want %s", in, got, want)
		}
	}
}

func TestDetectFormatFromReaderReplaysPeekedBytes(t *testing.T) {
	body := `{"InfoHash":"` + h1 + `","Name":"a"}` + "\n" + strings.Repeat(" ", 5000) + "\n" +
		`{"InfoHash":"` + h2 + `","Name":"b"}`

	format, r := DetectFormatFromReader(strings.NewReader(body))
	if format != FormatNDJSON {
		t.Fatalf("format = %s", format)
	}

	items, err := ParseNDJSON(r)
	if err != nil {
		t.Fatal(err)
	}

	if len(items) != 2 {
		t.Fatalf("expected both items after replay, got %d", len(items))
	}
}

func TestDetectCSVDelimiter(t *testing.T) {
	for header, want := range map[string]rune{
		"a,b,c": ',', "a\tb": '\t', "a;b": ';', "a|b": '|', "single": ',',
	} {
		if got := detectCSVDelimiter(header); got != want {
			t.Errorf("detectCSVDelimiter(%q) = %q, want %q", header, got, want)
		}
	}
}

func TestTryDecodeHashField(t *testing.T) {
	cases := map[string]string{
		strings.ToUpper(h1):    h1,
		"  " + h1 + "  ":       h1,
		b64(t, h1, false):      h1,
		b64(t, h1, true):       h1,
		"not a hash":           "",
		h1[:39]:                "",
		"QUJDREVGR0hJSktMTU5P": "", // valid base64, wrong length
	}

	for in, want := range cases {
		if got := tryDecodeHashField(in); got != want {
			t.Errorf("tryDecodeHashField(%q) = %q, want %q", in, got, want)
		}
	}
}

func TestParseContentType(t *testing.T) {
	cases := map[string]model.ContentType{
		"Movies": model.ContentTypeMovie, "movies_x264": model.ContentTypeMovie,
		"TV": model.ContentTypeTvShow, "tv_sd": model.ContentTypeTvShow, "Television": model.ContentTypeTvShow,
		"Audio": model.ContentTypeMusic, "music_mp3": model.ContentTypeMusic,
		"books": model.ContentTypeEbook, "Comics": model.ContentTypeComic,
		"audiobook": model.ContentTypeAudiobook, "games_pc_iso": model.ContentTypeGame,
		"Apps": model.ContentTypeSoftware, "software_pc": model.ContentTypeSoftware,
		"XXX": model.ContentTypeXxx, "porn": model.ContentTypeXxx,
	}

	for in, want := range cases {
		got := parseContentType(in)
		if !got.Valid || got.ContentType != want {
			t.Errorf("parseContentType(%q) = %+v, want %s", in, got, want)
		}
	}

	if got := parseContentType("other"); got.Valid {
		t.Errorf("expected invalid for unknown category, got %+v", got)
	}
}

func TestParseCSVStream(t *testing.T) {
	t.Run("comma with header", func(t *testing.T) {
		items, err := ParseCSV(strings.NewReader(
			"info_hash,name,size,category,seeders,leechers,date\n" +
				strings.ToUpper(h1) + ",\"Name, with comma\",1024,Movies,5,2,2026-07-17\n" +
				"garbage,skip me,1,tv,0,0,\n" +
				h2 + ",Second,2048,tv_sd,0,0,1784284200\n"))
		if err != nil {
			t.Fatal(err)
		}

		if len(items) != 2 {
			t.Fatalf("expected 2 valid rows, got %d: %+v", len(items), items)
		}

		a := items[0]
		if a.InfoHash != h1 || a.Name != "Name, with comma" || a.Size != 1024 ||
			a.ContentType.ContentType != model.ContentTypeMovie || a.Seeders != 5 || a.Leechers != 2 ||
			!a.PublishedAt.Equal(time.Date(2026, 7, 17, 0, 0, 0, 0, time.UTC)) {
			t.Errorf("row 1 parsed wrong: %+v", a)
		}

		if !items[1].PublishedAt.Equal(time.Unix(1784284200, 0).UTC()) {
			t.Errorf("unix timestamp date parsed wrong: %v", items[1].PublishedAt)
		}
	})

	t.Run("semicolon, hash header, base64 column", func(t *testing.T) {
		items, err := ParseCSV(strings.NewReader(
			"#ADDED;HASH(B64);NAME;SIZE(BYTES)\n" +
				"2015-Oct-27 04:10:22;" + b64(t, h1, false) + ";Old dump row;99\n"))
		if err != nil {
			t.Fatal(err)
		}

		if len(items) != 1 || items[0].InfoHash != h1 || items[0].Name != "Old dump row" {
			t.Fatalf("got %+v", items)
		}
	})

	t.Run("no recognizable hash header falls back to first data row", func(t *testing.T) {
		items, err := ParseCSV(strings.NewReader("col_a,col_b\nrow one," + h1 + "\nrow two," + h2 + "\n"))
		if err != nil {
			t.Fatal(err)
		}

		if len(items) != 2 || items[0].InfoHash != h1 || items[1].InfoHash != h2 {
			t.Fatalf("got %+v", items)
		}
	})

	t.Run("no hash anywhere is an error", func(t *testing.T) {
		if _, err := ParseCSV(strings.NewReader("a,b\nx,y\n")); err == nil {
			t.Fatal("expected error")
		}
	})
}

func TestParseNDJSONStream(t *testing.T) {
	items, err := ParseNDJSON(strings.NewReader(
		`{"InfoHash":"` + strings.ToUpper(h1) + `","Name":"a","Size":10,"ContentType":"movie","PublishedAt":"2026-07-17T00:00:00Z"}` + "\n" +
			"not json\n\n" +
			`{"InfoHash":"short","Name":"bad"}` + "\n" +
			`{"InfoHash":"` + h2 + `","Name":"b"}`))
	if err != nil {
		t.Fatal(err)
	}

	if len(items) != 2 || items[0].InfoHash != h1 || items[0].Size != 10 ||
		items[0].ContentType.ContentType != model.ContentTypeMovie || items[0].PublishedAt.IsZero() {
		t.Fatalf("got %+v", items)
	}
}

func TestParseSQLStream(t *testing.T) {
	t.Run("single-line insert with column list", func(t *testing.T) {
		items, err := ParseSQL(strings.NewReader(
			"INSERT INTO `torrents` (`id`, `name`, `size`, `hash`, `category`) VALUES " +
				"(1, 'It''s (a) name, with commas', 2048, '" + strings.ToUpper(h1) + "', 'Movies')," +
				"(2, 'Second', NULL, '" + h2 + "', NULL);\n"))
		if err != nil {
			t.Fatal(err)
		}

		if len(items) != 2 {
			t.Fatalf("expected 2 items, got %+v", items)
		}

		if items[0].InfoHash != h1 || items[0].Name != "It's (a) name, with commas" || items[0].Size != 2048 ||
			items[0].ContentType.ContentType != model.ContentTypeMovie {
			t.Errorf("row 1 wrong: %+v", items[0])
		}

		if items[1].InfoHash != h2 || items[1].Size != 0 || items[1].ContentType.Valid {
			t.Errorf("row 2 wrong: %+v", items[1])
		}
	})

	t.Run("multi-line phpMyAdmin insert", func(t *testing.T) {
		items, err := ParseSQL(strings.NewReader(
			"INSERT INTO `t` (`hash`, `title`) VALUES\n" +
				"('" + h1 + "', 'one'),\n" +
				"('" + h2 + "', 'two');\n" +
				"CREATE TABLE other (x int);\n" +
				"('" + h1 + "', 'must not be parsed: insert ended');\n"))
		if err != nil {
			t.Fatal(err)
		}

		if len(items) != 2 || items[0].Name != "one" || items[1].Name != "two" {
			t.Fatalf("got %+v", items)
		}
	})

	t.Run("postgres bytea hash without column list", func(t *testing.T) {
		items, err := ParseSQL(strings.NewReader(
			`INSERT INTO torrents VALUES ('\\x` + h1 + `', 'Bytea named torrent', 5000000, 3);` + "\n"))
		if err != nil {
			t.Fatal(err)
		}

		if len(items) != 1 || items[0].InfoHash != h1 || items[0].Name != "Bytea named torrent" ||
			items[0].Size != 5000000 {
			t.Fatalf("got %+v", items)
		}
	})
}

func TestParseDateFlexible(t *testing.T) {
	want := time.Date(2015, 10, 27, 4, 10, 22, 0, time.UTC)

	for _, in := range []string{"2015-10-27T04:10:22Z", "2015-10-27 04:10:22", "2015-Oct-27 04:10:22",
		"27 Oct 2015 04:10:22", "1445919022"} {
		if got := parseDateFlexible(in); !got.Equal(want) {
			t.Errorf("parseDateFlexible(%q) = %v", in, got)
		}
	}

	for _, in := range []string{"", "12345", "yesterday"} {
		if got := parseDateFlexible(in); !got.IsZero() {
			t.Errorf("parseDateFlexible(%q) = %v, want zero", in, got)
		}
	}
}

func TestAnalyzeStream(t *testing.T) {
	res := AnalyzeStream(strings.NewReader("hash,category\n" + h1 + ",movies\n" + h2 + ",unknownthing\n"))
	if res.Format != FormatCSV || res.TotalRows != 2 || res.Categories["movie"] != 1 ||
		res.Categories["unknown"] != 1 || res.Errors != 0 {
		t.Fatalf("got %+v", res)
	}
}
