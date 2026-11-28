package dbimport

import (
	"bytes"
	"compress/gzip"
	"crypto/sha1"
	"database/sql"
	"encoding/base64"
	"encoding/hex"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/anacrolix/torrent/bencode"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

const (
	h1 = "0123456789abcdef0123456789abcdef01234567"
	h2 = "89abcdef0123456789abcdef0123456789abcdef"
	h3 = "fedcba9876543210fedcba9876543210fedcba98"
)

func readAll(t *testing.T, format Format, in string, opts Options) ([]ParsedItem, []TableStats) {
	t.Helper()

	var items []ParsedItem

	tables, err := ParseStream(format, strings.NewReader(in), opts, func(it ParsedItem) error {
		items = append(items, it)
		return nil
	})
	if err != nil {
		t.Fatalf("parse: %v", err)
	}

	return items, tables
}

func TestDetectFormat(t *testing.T) {
	cases := map[string]Format{
		"info_hash,name\n" + h1 + ",x":                                            FormatCSV,
		"\xef\xbb\xbfinfo_hash,name\n":                                            FormatCSV,
		`{"info_hash":"` + h1 + `"}`:                                              FormatNDJSON,
		`[{"info_hash":"` + h1 + `"}]`:                                            FormatJSON,
		"--\n-- PostgreSQL database dump\n--\n\nSET statement_timeout = 0;":       FormatSQL,
		"-- MySQL dump 10.13\n/*!40101 SET @OLD=@@X */;\nDROP TABLE IF EXISTS t;": FormatSQL,
		"/*!40101 SET NAMES utf8 */;\nINSERT INTO t VALUES (1);":                  FormatSQL,
		"DROP TABLE IF EXISTS `torrents`;":                                        FormatSQL,
		"PRAGMA foreign_keys=OFF;\nBEGIN TRANSACTION;":                            FormatSQL,
		"SQLite format 3\x00rest":                                                 FormatSQLite,
	}
	for in, want := range cases {
		if got := DetectFormat([]byte(in)); got != want {
			t.Errorf("%q: got %s, want %s", in[:min(len(in), 30)], got, want)
		}
	}
}

func TestCSV(t *testing.T) {
	b64 := base64.StdEncoding.EncodeToString(mustHex(h2))
	in := "Name;Hash(B64);Size;Category;Date\n" +
		"Ubuntu, 24.04;" + b64 + ";123456789;Software;2024-04-25\n" +
		"Too;" + h1 + ";1\n" + // fewer fields than the header
		"Extra;" + h3 + ";5;Movies;2020-01-01;unexpected;more\n" + // more fields
		"No hash;nothing;3;tv;\n"

	items, tables := readAll(t, FormatCSV, in, Options{})
	if len(items) != 3 || tables[0].Bad != 1 {
		t.Fatalf("want 3 items and 1 bad row, got %d items, stats %+v", len(items), tables[0])
	}

	if items[0].InfoHash != h2 || items[0].Name != "Ubuntu, 24.04" || items[0].Size != 123456789 ||
		items[0].ContentType.ContentType != model.ContentTypeSoftware || items[0].PublishedAt.Year() != 2024 {
		t.Errorf("first row: %+v", items[0])
	}

	if items[2].ContentType.ContentType != model.ContentTypeMovie {
		t.Errorf("ragged row lost its category: %+v", items[2])
	}

	// no header, magnet links
	items, _ = readAll(t, FormatCSV, "magnet:?xt=urn:btih:"+h1+"&dn=Some+Name,7\n"+h2+",Other,99999999\n", Options{})
	if len(items) != 2 || items[0].InfoHash != h1 || items[1].Name != "Other" || items[1].Size != 99999999 {
		t.Errorf("headerless: %+v", items)
	}
}

func TestNDJSON(t *testing.T) {
	long := `{"info_hash":"` + h3 + `","name":"` + strings.Repeat("x", maxJSONLine+10) + `"}`
	in := `{"InfoHash":"` + h1 + `","Name":"Old style","Size":10}` + "\n" +
		`{"info_hash":"` + h2 + `","title":"Alias","size":"20","category":"tv"}` + "\n" +
		"not json\n" + long + "\n" +
		`{"hash":"` + strings.ToUpper(h3) + `","name":"After the long line"}` + "\n"

	items, tables := readAll(t, FormatNDJSON, in, Options{})
	if len(items) != 3 || tables[0].Bad != 2 {
		t.Fatalf("want 3 items, 2 bad; got %d, %+v", len(items), tables[0])
	}

	if items[1].Name != "Alias" || items[1].Size != 20 || items[1].ContentType.ContentType != model.ContentTypeTvShow {
		t.Errorf("aliases: %+v", items[1])
	}

	if items[2].Name != "After the long line" || items[2].InfoHash != h3 {
		t.Errorf("reading stopped at the long line: %+v", items[2])
	}

	items, _ = readAll(t, FormatJSON, `[{"infohash":"`+h1+`","name":"a"},{"infohash":"`+h2+`"}]`, Options{})
	if len(items) != 2 {
		t.Errorf("json array: %+v", items)
	}
}

func TestSQLMySQLDump(t *testing.T) {
	in := "-- MySQL dump 10.13\n/*!40101 SET NAMES utf8mb4 */;\n" +
		"DROP TABLE IF EXISTS `files`;\nCREATE TABLE `files` (\n  `id` int NOT NULL,\n  `info_hash` char(40),\n  `path` text,\n  PRIMARY KEY (`id`)\n);\n" +
		"INSERT INTO `files` VALUES (1,'" + h1 + "','a.mkv'),(2,'" + h1 + "','b.mkv');\n" +
		"CREATE TABLE `torrents` (\n  `id` int NOT NULL AUTO_INCREMENT,\n  `name` varchar(255) DEFAULT 'x,y',\n  `hash` binary(20),\n  `size` bigint,\n  `added` int,\n  KEY `idx` (`hash`)\n) ENGINE=InnoDB;\n" +
		"INSERT INTO `torrents` VALUES (1,'It\\'s; a (test), ok',0x" + h2 + ",1000,1600000000),\n" +
		"(2,'Binary',_binary '" + string(mustHex(h3)) + "',2000,NULL);\n" +
		"INSERT IGNORE INTO `torrents` (`hash`,`name`) VALUES ('" + h1 + "','With cols');\n"

	items, tables := readAll(t, FormatSQL, in, Options{Table: "torrents"})
	if len(tables) != 2 || tables[0].Name != "files" || tables[1].Rows != 3 || tables[1].HashColumn != "hash" {
		t.Fatalf("tables: %+v", tables)
	}

	if len(items) != 3 {
		t.Fatalf("want 3 torrents, got %+v", items)
	}

	if items[0].InfoHash != h2 || items[0].Name != "It's; a (test), ok" || items[0].Size != 1000 || items[0].PublishedAt.IsZero() {
		t.Errorf("0x row: %+v", items[0])
	}

	if items[1].InfoHash != h3 || items[1].Name != "Binary" {
		t.Errorf("_binary row: %+v", items[1])
	}

	if items[2].InfoHash != h1 || items[2].Name != "With cols" {
		t.Errorf("column list row: %+v", items[2])
	}
}

func TestSQLPgDump(t *testing.T) {
	in := "--\n-- PostgreSQL database dump\n--\n\nSET standard_conforming_strings = on;\n" +
		"CREATE TABLE public.torrents (\n    info_hash bytea NOT NULL,\n    name text NOT NULL,\n    size bigint\n);\n" +
		"COPY public.torrents (info_hash, name, size) FROM stdin;\n" +
		"\\\\x" + h1 + "\tTab\\there\t100\n" +
		"\\\\x" + h2 + "\tC:\\\\path\t\\N\n" +
		"\\.\n\n" +
		"INSERT INTO public.torrents VALUES ('\\x" + h3 + "', 'C:\\dir ends with\\', 5);\n"

	items, _ := readAll(t, FormatSQL, in, Options{})
	if len(items) != 3 {
		t.Fatalf("want 3, got %+v", items)
	}

	if items[0].InfoHash != h1 || items[0].Name != "Tab\there" || items[0].Size != 100 {
		t.Errorf("copy row: %+v", items[0])
	}

	if items[1].Name != `C:\path` {
		t.Errorf("copy escapes: %q", items[1].Name)
	}

	if items[2].InfoHash != h3 || items[2].Name != `C:\dir ends with\` || items[2].Size != 5 {
		t.Errorf("pg insert with literal backslashes: %+v", items[2])
	}
}

func TestSQLHugeStatement(t *testing.T) {
	var b strings.Builder

	b.WriteString("INSERT INTO t (info_hash, name) VALUES ")

	n := 120000 // about 12 MB on one line
	for i := range n {
		if i > 0 {
			b.WriteByte(',')
		}

		b.WriteString("('" + h1 + "','name number ")
		b.WriteString(strings.Repeat("x", 40))
		b.WriteString("')")
	}

	b.WriteString(";\nINSERT INTO t (info_hash, name) VALUES ('" + h2 + "','after');\n")

	items, _ := readAll(t, FormatSQL, b.String(), Options{})
	if len(items) != n+1 || items[n].Name != "after" {
		t.Fatalf("got %d items", len(items))
	}
}

func mustHex(s string) []byte {
	b, err := hex.DecodeString(s)
	if err != nil {
		panic(err)
	}

	return b
}

func TestSQLiteMagneticoAndTorrentFiles(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "m.sqlite3")

	db, err := sql.Open("sqlite", "file:"+path)
	if err != nil {
		t.Fatal(err)
	}

	mustExec := func(q string, args ...any) {
		t.Helper()

		if _, err := db.Exec(q, args...); err != nil {
			t.Fatalf("%s: %v", q, err)
		}
	}

	// magnetico: hash stored as a 20-byte BLOB
	mustExec(`CREATE TABLE torrents (id INTEGER PRIMARY KEY, info_hash BLOB, name TEXT, total_size INTEGER, discovered_on INTEGER)`)
	mustExec(`CREATE TABLE files (id INTEGER PRIMARY KEY, torrent_id INTEGER, size INTEGER, path TEXT)`)
	mustExec(`INSERT INTO torrents VALUES (1, ?, 'Magnetico one', 5000, 1600000000)`, mustHex(h1))
	mustExec(`INSERT INTO torrents VALUES (2, ?, 'Magnetico two', 6000, 1600000001)`, mustHex(h2))
	db.Close()

	var items []ParsedItem

	tables, err := ParseSQLite(path, Options{}, func(it ParsedItem) error {
		items = append(items, it)
		return nil
	})
	if err != nil {
		t.Fatal(err)
	}

	if len(items) != 2 || items[0].InfoHash != h1 || items[1].Size != 6000 || items[0].PublishedAt.IsZero() || tables[0].Name != "torrents" {
		t.Fatalf("magnetico: %+v %+v", items, tables)
	}

	// The Pirate Bay: .torrent files in a separate table
	path2 := filepath.Join(dir, "tpb.sqlite")
	db, _ = sql.Open("sqlite", "file:"+path2)

	info := map[string]any{"name": "x", "piece length": 16384, "pieces": strings.Repeat("a", 20), "length": 1}

	rawInfo, _ := bencode.Marshal(info)
	file, _ := bencode.Marshal(map[string]any{"announce": "udp://t", "info": bencode.Bytes(rawInfo)})
	sum := sha1.Sum(rawInfo)

	for _, q := range []string{
		`CREATE TABLE torrentinfo (id INTEGER, title TEXT, size INTEGER, cat INTEGER, dt TEXT)`,
		`CREATE TABLE torrents (id INTEGER, file BLOB)`,
		`CREATE TABLE cat (id INTEGER, title TEXT)`,
	} {
		if _, err := db.Exec(q); err != nil {
			t.Fatal(err)
		}
	}

	_, _ = db.Exec(`INSERT INTO torrentinfo VALUES (7, 'From a file', 42, 205, '2015-10-27 04:10:22')`)
	_, _ = db.Exec(`INSERT INTO torrents VALUES (7, ?)`, file)
	db.Close()

	items = nil

	if _, err := ParseSQLite(path2, Options{}, func(it ParsedItem) error {
		items = append(items, it)
		return nil
	}); err != nil {
		t.Fatal(err)
	}

	if len(items) != 1 || items[0].InfoHash != hex.EncodeToString(sum[:]) ||
		items[0].ContentType.ContentType != model.ContentTypeTvShow || items[0].Name != "From a file" {
		t.Fatalf("tpb: %+v", items)
	}

	// a bare info dictionary hashes whole
	if got := infoHashOfTorrentFile(rawInfo); got != hex.EncodeToString(sum[:]) {
		t.Errorf("bare info: %s", got)
	}
}

func TestUploadGzipAndAnalysis(t *testing.T) {
	s := newUploadStore(t.TempDir(), 0)

	var csv strings.Builder

	csv.WriteString("info_hash,name,category\n")

	for i := range 300 {
		h := sha1.Sum([]byte{byte(i), byte(i >> 8)})
		cat := "movies"

		if i%3 == 0 {
			cat = "tv"
		}

		csv.WriteString(hex.EncodeToString(h[:]) + ",Name " + strings.Repeat("y", i%7) + "," + cat + "\n")
	}

	var gz bytes.Buffer

	zw := gzip.NewWriter(&gz)
	_, _ = zw.Write([]byte(csv.String()))
	_ = zw.Close()

	u, err := s.save("dump.csv.gz", &gz)
	if err != nil {
		t.Fatal(err)
	}

	if u.Format != FormatCSV || u.Compression != CompressionGzip {
		t.Fatalf("upload %+v", u)
	}

	a, err := s.analyze(u, "")
	if err != nil {
		t.Fatal(err)
	}

	if a.Rows != 300 || !a.Complete || a.Categories["tv_show"] != 100 || len(a.Samples) != sampleRows {
		t.Fatalf("analysis %+v", a)
	}

	s.remove(u.ID)

	if _, err := os.Stat(s.dataPath(u.ID)); !os.IsNotExist(err) {
		t.Error("upload not removed")
	}

	// the size limit
	small := newUploadStore(t.TempDir(), 10)
	if _, err := small.save("x.csv", strings.NewReader(strings.Repeat("a", 100))); err == nil {
		t.Error("over the limit should fail")
	}
}

func TestHashForms(t *testing.T) {
	raw := mustHex(h1)
	cases := map[string]string{
		h1:                                     h1,
		strings.ToUpper(h1):                    h1,
		`\x` + h1:                              h1,
		"0x" + h1:                              h1,
		base64.StdEncoding.EncodeToString(raw): h1,
		"magnet:?xt=urn:btih:" + h1 + "&dn=x":  h1,
		"short":                                "",
	}
	for in, want := range cases {
		if got := hashFromText(in); got != want {
			t.Errorf("%q: got %q, want %q", in, got, want)
		}
	}

	if got := hashFromBytes(raw); got != h1 {
		t.Errorf("binary: %s", got)
	}

	if cleanText("a\x00b\xff") != "ab" {
		t.Error("cleanText")
	}
}
