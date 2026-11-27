package prowlarr

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"strconv"
	"strings"
	"sync"
	"testing"

	"go.uber.org/zap"
)

// regProwlarr serves just enough of the API for registration.
type regProwlarr struct {
	mu        sync.Mutex
	indexers  []jsonObject
	schema    []jsonObject
	profiles  string
	saveFails string // validation message returned on save, if set
	byID      map[int]jsonObject
	posted    []jsonObject
	put       []jsonObject
}

func torznabTemplate(name, baseURL string) jsonObject {
	return jsonObject{
		"name": name, "implementation": "Torznab", "definitionName": "Torznab", "appProfileId": float64(0),
		"privacy": "private",
		"fields": []interface{}{
			map[string]interface{}{"name": "baseUrl", "value": baseURL},
			map[string]interface{}{"name": "apiPath", "value": "/api"},
			map[string]interface{}{"name": "apiKey", "value": nil},
		},
	}
}

func newFakeProwlarr() *regProwlarr {
	return &regProwlarr{
		schema: []jsonObject{
			{"name": "BitMagnet (Local DHT)", "implementation": "Cardigann", "definitionName": "bitmagnet",
				"fields": []interface{}{map[string]interface{}{"name": "baseUrl", "value": nil}}},
			torznabTemplate("AnimeTosho", "https://feed.animetosho.org"),
			torznabTemplate("Generic Torznab", ""),
		},
		profiles: `[{"id":7,"name":"Standard"}]`,
	}
}

func (f *regProwlarr) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	f.mu.Lock()
	defer f.mu.Unlock()

	if r.Header.Get("X-Api-Key") != "prowlarr-key" {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	write := func(v interface{}) { _ = json.NewEncoder(w).Encode(v) }
	path := strings.TrimPrefix(r.URL.Path, "/api/v1/")

	switch {
	case r.Method == http.MethodGet && path == "indexer":
		write(f.indexers)
	case r.Method == http.MethodGet && strings.HasPrefix(path, "indexer/") && path != "indexer/schema":
		id, _ := strconv.Atoi(strings.TrimPrefix(path, "indexer/"))
		if obj, ok := f.byID[id]; ok {
			write(obj)
		} else {
			w.WriteHeader(http.StatusNotFound)
		}
	case r.Method == http.MethodGet && path == "indexer/schema":
		write(f.schema)
	case r.Method == http.MethodGet && path == "appprofile":
		_, _ = io.WriteString(w, f.profiles)
	case (r.Method == http.MethodPost && path == "indexer") || (r.Method == http.MethodPut && strings.HasPrefix(path, "indexer/")):
		var obj jsonObject
		_ = json.NewDecoder(r.Body).Decode(&obj)

		// Like Prowlarr: disabled indexers are saved without a test.
		if obj["enable"] != false && f.saveFails != "" {
			w.WriteHeader(http.StatusBadRequest)
			write([]validationFailure{{PropertyName: "BaseUrl", ErrorMessage: f.saveFails}})

			return
		}

		if r.Method == http.MethodPost {
			obj["id"] = float64(200 + len(f.posted))
			f.posted = append(f.posted, obj)
			w.WriteHeader(http.StatusCreated)
		} else {
			f.put = append(f.put, obj)
		}

		if f.byID == nil {
			f.byID = map[int]jsonObject{}
		}

		f.byID[intOf(obj["id"])] = obj

		write(obj)
	default:
		w.WriteHeader(http.StatusNotFound)
	}
}

func setupReg(t *testing.T) (*regProwlarr, *prowlarrClient) {
	t.Helper()

	f := newFakeProwlarr()
	srv := httptest.NewServer(f)
	t.Cleanup(srv.Close)

	return f, newClient(srv.URL, "prowlarr-key")
}

func TestRegisterAddsGenericTorznab(t *testing.T) {
	f, cl := setupReg(t)

	res, err := register(context.Background(), cl, RegisterRequest{
		BitmagnetURL: "http://192.0.2.10:3333/", APIKey: "bm-key",
	})
	if err != nil {
		t.Fatal(err)
	}

	if res.ID != 200 || res.Updated || res.BaseURL != "http://192.0.2.10:3333/torznab" {
		t.Fatalf("unexpected result %+v", res)
	}

	if len(f.posted) != 1 {
		t.Fatalf("posted %d indexers", len(f.posted))
	}

	got := f.posted[0]
	if got["name"] != "bitmagnet" || got["appProfileId"] != float64(7) || got["enable"] != true {
		t.Errorf("indexer fields: name=%v profile=%v enable=%v", got["name"], got["appProfileId"], got["enable"])
	}

	if fieldString(got, "baseUrl") != "http://192.0.2.10:3333/torznab" || fieldString(got, "apiPath") != "/api" ||
		fieldString(got, "apiKey") != "bm-key" {
		t.Errorf("fields: %v", got["fields"])
	}
}

func TestRegisterUpdatesExistingInsteadOfDuplicating(t *testing.T) {
	f, cl := setupReg(t)

	existing := torznabTemplate("My bitmagnet", "http://192.0.2.10:3333/torznab/")
	existing["id"] = float64(123)
	existing["enable"] = false
	f.indexers = []jsonObject{existing}

	res, err := register(context.Background(), cl, RegisterRequest{BitmagnetURL: "http://192.0.2.10:3333", APIKey: "bm-key"})
	if err != nil {
		t.Fatal(err)
	}

	if !res.Updated || res.ID != 123 || len(f.posted) != 0 || len(f.put) != 1 {
		t.Fatalf("result %+v, posted %d, put %d", res, len(f.posted), len(f.put))
	}

	if fieldString(f.put[0], "apiKey") != "bm-key" || f.put[0]["enable"] != true || f.put[0]["name"] != "My bitmagnet" {
		t.Errorf("update should set the key and enable, keeping the user's name: %v", f.put[0])
	}
}

func TestRegisterErrors(t *testing.T) {
	ctx := context.Background()

	f, cl := setupReg(t)
	f.schema = f.schema[:1] // only the Cardigann definition

	if _, err := register(ctx, cl, RegisterRequest{BitmagnetURL: "http://h:3333", APIKey: "k"}); !errors.Is(err, ErrNoTemplate) {
		t.Errorf("no template: %v", err)
	}

	f, cl = setupReg(t)
	f.saveFails = "Unable to connect to indexer, check the log above the ValidationFailure for more details. Connection refused"

	if _, err := register(ctx, cl, RegisterRequest{BitmagnetURL: "http://h:3333", APIKey: "k"}); !errors.Is(err, ErrBitmagnetUnreachable) {
		t.Errorf("unreachable: %v", err)
	}

	f, cl = setupReg(t)
	f.saveFails = "Indexer responded with an error: Incorrect user credentials"

	if _, err := register(ctx, cl, RegisterRequest{BitmagnetURL: "http://h:3333", APIKey: "k"}); !errors.Is(err, ErrBitmagnetKeyRejected) {
		t.Errorf("key rejected: %v", err)
	}

	f, cl = setupReg(t)
	f.profiles = `[]`

	if _, err := register(ctx, cl, RegisterRequest{BitmagnetURL: "http://h:3333", APIKey: "k"}); !errors.Is(err, ErrNoAppProfile) {
		t.Errorf("no profile: %v", err)
	}

	_, cl = setupReg(t)
	if _, err := register(ctx, cl, RegisterRequest{BitmagnetURL: "192.0.2.10:3333", APIKey: "k"}); err == nil {
		t.Error("an address without http:// should be rejected")
	}
}

func TestRegisteredIndexerIsSelf(t *testing.T) {
	d := newSelfDetector("", ":3333")
	d.probeTitle = nil
	copyOfD := d // the reconciler and prober hold copies

	idx := Indexer{ID: 555, Implementation: "Torznab", Fields: []IndexerField{
		{Name: "baseUrl", Value: json.RawMessage(`"http://203.0.113.5:9999/torznab"`)},
	}}

	if ok, _ := copyOfD.isSelf(context.Background(), idx); ok {
		t.Fatal("unknown indexer should not be self")
	}

	d.known.add(555)

	if ok, how := copyOfD.isSelf(context.Background(), idx); !ok || how != "registered" {
		t.Fatalf("registered id not seen by a copy: %v %s", ok, how)
	}

	// Prowlarr reused the ID for an unrelated indexer: not self.
	reused := Indexer{ID: 555, Implementation: "Cardigann", DefinitionName: "yts"}
	if ok, _ := copyOfD.isSelf(context.Background(), reused); ok {
		t.Fatal("a reused ID for another indexer must not count as self")
	}
}

// A brand-new bitmagnet has nothing searchable, so Prowlarr's test search is
// empty. Registration saves the indexer paused instead of failing; any other
// failure still fails.
func TestRegisterPausesWhenOnlyResultsAreMissing(t *testing.T) {
	f, cl := setupReg(t)
	f.saveFails = "Query successful, but no results were returned from your indexer. This may be an issue with the indexer"

	res, err := register(context.Background(), cl, RegisterRequest{BitmagnetURL: "http://h:3333", APIKey: "k"})
	if err != nil {
		t.Fatal(err)
	}

	if !res.Paused || res.ID == 0 || len(f.posted) != 1 || f.posted[0]["enable"] != false {
		t.Fatalf("result %+v, posted %v", res, f.posted)
	}

	f, cl = setupReg(t)
	f.saveFails = "Unable to connect to indexer"

	if _, err := register(context.Background(), cl, RegisterRequest{BitmagnetURL: "http://h:3333", APIKey: "k"}); err == nil || len(f.posted) != 0 {
		t.Fatalf("a real failure must not be saved paused: err=%v posted=%d", err, len(f.posted))
	}
}

// The paused indexer is switched on once Prowlarr's test search succeeds, and
// forgotten if it is deleted from Prowlarr.
func TestEnablePending(t *testing.T) {
	f, cl := setupReg(t)
	f.saveFails = "Query successful, but no results were returned from your indexer."

	res, err := register(context.Background(), cl, RegisterRequest{BitmagnetURL: "http://h:3333", APIKey: "k"})
	if err != nil || !res.Paused {
		t.Fatalf("setup: %+v %v", res, err)
	}

	store := newFakeStore()
	_ = store.SetPendingEnable(context.Background(), res.ID, true)
	_ = store.SetPendingEnable(context.Background(), 999, true) // deleted from Prowlarr
	c := &crawler{store: store, logger: zap.NewNop().Sugar()}
	c.client.Store(cl)
	c.config.URL, c.config.APIKey = cl.baseURL, cl.apiKey

	c.enablePending(context.Background())

	ids, _ := store.PendingEnable(context.Background())
	if len(ids) != 1 || ids[0] != res.ID {
		t.Fatalf("still nothing to find: want only %d pending, got %v", res.ID, ids)
	}

	f.saveFails = "" // bitmagnet now has torrents
	c.enablePending(context.Background())

	if ids, _ = store.PendingEnable(context.Background()); len(ids) != 0 {
		t.Fatalf("should be switched on and forgotten: %v", ids)
	}

	if f.byID[res.ID]["enable"] != true {
		t.Fatalf("indexer not enabled in Prowlarr: %v", f.byID[res.ID]["enable"])
	}
}
