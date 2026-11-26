package rssfeed

import (
	"encoding/base32"
	"encoding/hex"
	"strings"
	"testing"
	"time"
)

const testHash = "0123456789abcdef0123456789abcdef01234567"

func testHashBase32(t *testing.T) string {
	t.Helper()

	raw, err := hex.DecodeString(testHash)
	if err != nil {
		t.Fatal(err)
	}

	return base32.StdEncoding.WithPadding(base32.NoPadding).EncodeToString(raw)
}

func feed(items ...string) string {
	return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:torznab="http://torznab.com/schemas/2015/feed"
     xmlns:nyaa="https://nyaa.si/xmlns/nyaa">
<channel><title>t</title>` + strings.Join(items, "") + `</channel></rss>`
}

func parseOne(t *testing.T, xmlDoc string) FeedItem {
	t.Helper()

	items, err := ParseFeed(strings.NewReader(xmlDoc))
	if err != nil {
		t.Fatalf("ParseFeed: %v", err)
	}

	if len(items) != 1 {
		t.Fatalf("expected 1 item, got %d", len(items))
	}

	return items[0]
}

func TestParseFeedHashSources(t *testing.T) {
	b32 := testHashBase32(t)
	upper := strings.ToUpper(testHash)

	cases := map[string]string{
		"magnet hex in link":       `<item><title>a</title><link>magnet:?xt=urn:btih:` + upper + `&amp;dn=a</link></item>`,
		"magnet base32 in link":    `<item><title>a</title><link>magnet:?xt=urn:btih:` + b32 + `</link></item>`,
		"torznab infohash attr":    `<item><title>a</title><torznab:attr name="infohash" value="` + testHash + `"/></item>`,
		"torznab magneturl attr":   `<item><title>a</title><torznab:attr name="magneturl" value="magnet:?xt=urn:btih:` + testHash + `"/></item>`,
		"plain info_hash element":  `<item><title>a</title><info_hash>` + testHash + `</info_hash></item>`,
		"nyaa infoHash element":    `<item><title>a</title><nyaa:infoHash>` + testHash + `</nyaa:infoHash></item>`,
		"ezrss torrent block":      `<item><title>a</title><torrent><infoHash>` + upper + `</infoHash></torrent></item>`,
		"ezrss magnetURI":          `<item><title>a</title><torrent><magnetURI>magnet:?xt=urn:btih:` + testHash + `</magnetURI></torrent></item>`,
		"magnet in enclosure url":  `<item><title>a</title><enclosure url="magnet:?xt=urn:btih:` + testHash + `" length="1"/></item>`,
		"magnet in guid":           `<item><title>a</title><guid>magnet:?xt=urn:btih:` + testHash + `</guid></item>`,
		"bare hash guid":           `<item><title>a</title><guid isPermaLink="false">` + testHash + `</guid></item>`,
		"magnet in any attribute":  `<item><title>a</title><foo url="magnet:?xt=urn:btih:` + testHash + `"/></item>`,
	}

	for name, item := range cases {
		t.Run(name, func(t *testing.T) {
			got := parseOne(t, feed(item))
			if got.InfoHash != testHash {
				t.Fatalf("InfoHash = %q, want %q", got.InfoHash, testHash)
			}
		})
	}
}

func TestParseFeedDropsItemsWithoutHash(t *testing.T) {
	items, err := ParseFeed(strings.NewReader(feed(
		`<item><title>no hash</title><link>https://example.com/x.torrent</link></item>`,
		`<item><title>has hash</title><info_hash>`+testHash+`</info_hash></item>`,
		`<item><title>bad hash</title><info_hash>not-a-hash</info_hash></item>`,
	)))
	if err != nil {
		t.Fatal(err)
	}

	if len(items) != 1 || items[0].Title != "has hash" {
		t.Fatalf("expected only the hashed item, got %+v", items)
	}
}

func TestParseFeedSizeAndSeeds(t *testing.T) {
	got := parseOne(t, feed(`<item><title>a</title>
		<torznab:attr name="infohash" value="`+testHash+`"/>
		<torznab:attr name="seeders" value="12"/>
		<torznab:attr name="peers" value="3"/>
		<torznab:attr name="size" value="1048576"/></item>`))

	if got.Seeders != 12 || got.Leechers != 3 || got.Size != 1048576 {
		t.Fatalf("got seeders=%d leechers=%d size=%d", got.Seeders, got.Leechers, got.Size)
	}

	ez := parseOne(t, feed(`<item><title>a</title><torrent><infoHash>`+testHash+
		`</infoHash><contentLength>2048</contentLength><seeders>5</seeders><peers>2</peers></torrent></item>`))

	if ez.Seeders != 5 || ez.Leechers != 2 || ez.Size != 2048 {
		t.Fatalf("ezRSS got seeders=%d leechers=%d size=%d", ez.Seeders, ez.Leechers, ez.Size)
	}

	enc := parseOne(t, feed(`<item><title>a</title><enclosure url="magnet:?xt=urn:btih:`+testHash+
		`" length="4096"/><size>9999</size></item>`))
	if enc.Size != 4096 {
		t.Fatalf("enclosure length should win, got %d", enc.Size)
	}
}

func TestParseFeedLatin1(t *testing.T) {
	// The torrentdownloads case: an ISO-8859-1 feed with a non-ASCII byte.
	doc := []byte(`<?xml version="1.0" encoding="ISO-8859-1"?><rss><channel><item><title>Caf` +
		string([]byte{0xE9}) + `</title><info_hash>` + testHash + `</info_hash></item></channel></rss>`)

	got := parseOne(t, string(doc))
	if got.Title != "Café" {
		t.Fatalf("Title = %q, want %q", got.Title, "Café")
	}
}

func TestParseDate(t *testing.T) {
	want := time.Date(2026, 7, 17, 10, 30, 0, 0, time.UTC)

	for _, in := range []string{
		"Fri, 17 Jul 2026 10:30:00 +0000",
		"Fri, 17 Jul 2026 10:30:00 UTC",
		"2026-07-17T10:30:00Z",
		"2026-07-17 10:30:00",
	} {
		if got := parseDate(in); !got.Equal(want) {
			t.Errorf("parseDate(%q) = %v, want %v", in, got, want)
		}
	}

	if got := parseDate("", "  ", "garbage"); !got.IsZero() {
		t.Errorf("expected zero time for unparseable input, got %v", got)
	}

	if got := parseDate("", "2026-07-17T10:30:00Z"); !got.Equal(want) {
		t.Errorf("expected fallback to second candidate, got %v", got)
	}
}

func TestNormalizeInfoHash(t *testing.T) {
	if got := normalizeInfoHash("  " + strings.ToUpper(testHash) + " "); got != testHash {
		t.Errorf("hex: got %q", got)
	}

	if got := normalizeInfoHash(testHashBase32(t)); got != testHash {
		t.Errorf("base32: got %q", got)
	}

	for _, bad := range []string{"", "xyz", testHash[:39], testHash + "0"} {
		if got := normalizeInfoHash(bad); got != "" {
			t.Errorf("normalizeInfoHash(%q) = %q, want empty", bad, got)
		}
	}
}
