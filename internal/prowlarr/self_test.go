package prowlarr

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"testing"
)

func loadFixture(t *testing.T) map[int]Indexer {
	t.Helper()

	data, err := os.ReadFile("testdata/indexers.json")
	if err != nil {
		t.Fatal(err)
	}

	var list []Indexer
	if err := json.Unmarshal(data, &list); err != nil {
		t.Fatal(err)
	}

	m := make(map[int]Indexer, len(list))
	for _, i := range list {
		m[i.ID] = i
	}

	return m
}

func noProbe(t *testing.T) func(context.Context, string) string {
	return func(_ context.Context, u string) string {
		t.Errorf("unexpected probe of %s", u)
		return ""
	}
}

func TestFixtureParses(t *testing.T) {
	idx := loadFixture(t)

	tpb := idx[20]
	if tpb.Implementation != "Cardigann" || tpb.Privacy != "public" || tpb.StringField("baseUrl") != "https://thepiratebay.org/" {
		t.Fatalf("unexpected parse: %+v", tpb)
	}

	if got := idx[127].StringField("apiPath"); got != "/api" {
		t.Fatalf("apiPath = %q", got)
	}

	if got := idx[66].StringField("baseUrl"); got != "" {
		t.Fatalf("null baseUrl should read as empty, got %q", got)
	}
}

func TestSelfByAddressNeedsHostAndPort(t *testing.T) {
	idx := loadFixture(t)
	bm := idx[127] // Torznab at http://192.0.2.10:3333/torznab

	cases := []struct {
		name    string
		selfURL string
		want    bool
	}{
		{"matching host and port", "http://192.0.2.10:3333", true},
		{"same host, other port (e.g. Prowlarr on 9696)", "http://192.0.2.10:9696", false},
		{"no self_url: LAN IP is not localhost", "", false},
	}

	for _, c := range cases {
		d := newSelfDetector(c.selfURL, ":3333")
		d.probeTitle = nil

		if got, _ := d.isSelf(context.Background(), bm); got != c.want {
			t.Errorf("%s: isSelf = %v, want %v", c.name, got, c.want)
		}
	}
}

func TestSelfByDefinition(t *testing.T) {
	d := newSelfDetector("", ":3333")
	d.probeTitle = noProbe(t)

	got, how := d.isSelf(context.Background(), Indexer{Implementation: "Cardigann", DefinitionName: "bitmagnet"})
	if !got || how != "definition" {
		t.Fatalf("got %v/%q", got, how)
	}
}

func TestNonTorznabIndexersAreNeverProbed(t *testing.T) {
	d := newSelfDetector("", ":3333")
	d.probeTitle = noProbe(t)

	for id, i := range loadFixture(t) {
		if i.Implementation == "Torznab" {
			continue
		}

		if got, _ := d.isSelf(context.Background(), i); got {
			t.Errorf("indexer %d (%s) wrongly detected as self", id, i.Name)
		}
	}
}

func TestSelfByTorznabCapsProbe(t *testing.T) {
	serve := func(title string) *httptest.Server {
		return httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			if r.URL.Path != "/torznab/api" || r.URL.Query().Get("t") != "caps" {
				http.NotFound(w, r)
				return
			}
			_, _ = w.Write([]byte(`<?xml version="1.0"?><caps><server title="` + title + `"/></caps>`))
		}))
	}

	bitmagnet := serve("bitmagnet")
	defer bitmagnet.Close()

	jackett := serve("Jackett")
	defer jackett.Close()

	d := newSelfDetector("", ":3333") // real probe; addresses won't match the test servers' ports

	torznab := func(base string) Indexer {
		return Indexer{Implementation: "Torznab", Fields: []IndexerField{
			{Name: "baseUrl", Value: json.RawMessage(`"` + base + `/torznab"`)},
			{Name: "apiPath", Value: json.RawMessage(`"/api"`)},
		}}
	}

	if got, how := d.isSelf(context.Background(), torznab(bitmagnet.URL)); !got || how != "torznab caps" {
		t.Errorf("bitmagnet caps: got %v/%q", got, how)
	}

	if got, _ := d.isSelf(context.Background(), torznab(jackett.URL)); got {
		t.Error("another Torznab server must not be treated as self")
	}

	if got, _ := d.isSelf(context.Background(), torznab("http://127.0.0.1:1")); got {
		t.Error("unreachable server must not be treated as self")
	}
}
