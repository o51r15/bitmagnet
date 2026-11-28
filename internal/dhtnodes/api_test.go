package dhtnodes

import (
	"bytes"
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strconv"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/blocking"
	"github.com/bitmagnet-io/bitmagnet/internal/database/dao"
	"github.com/bitmagnet-io/bitmagnet/internal/dhtcrawler"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"github.com/gin-gonic/gin"
	"go.uber.org/zap"
	"gorm.io/gorm"
)

type passBlocking struct{ blocked []protocol.ID }

func (p *passBlocking) Filter(_ context.Context, h []protocol.ID) ([]protocol.ID, error) {
	return h, nil
}

func (p *passBlocking) Block(_ context.Context, h []protocol.ID, _ bool) error {
	p.blocked = append(p.blocked, h...)
	return nil
}

func (p *passBlocking) Flush(context.Context) error { return nil }

var _ blocking.Manager = (*passBlocking)(nil)

type harness struct {
	t     *testing.T
	db    *gorm.DB
	store *Store
	block *passBlocking
	api   *api
	srv   http.Handler
}

func newHarness(t *testing.T) *harness {
	t.Helper()
	gin.SetMode(gin.TestMode)

	db := pgtest.New(t).Gorm
	q := dao.Use(db)
	bm := &passBlocking{}
	cfg := dhtcrawler.NewDefaultConfig()
	cfg.ScalingFactor = 3

	direct := dhtcrawler.NewDirectStoreFrom(cfg,
		lazy.New(func() (*dao.Query, error) { return q, nil }),
		lazy.New(func() (blocking.Manager, error) { return bm, nil }),
		nil, zap.NewNop().Sugar())
	t.Cleanup(direct.Close)

	s := NewStore(lazy.New(func() (*gorm.DB, error) { return db, nil }))
	e := gin.New()

	a := newAPI(s, direct, cfg, zap.NewNop().Sugar())
	if err := a.Apply(e); err != nil {
		t.Fatal(err)
	}

	return &harness{t: t, db: db, store: s, block: bm, api: a, srv: e}
}

// call sends a JSON request and decodes a JSON reply into out (if not nil).
func (h *harness) call(method, path, token string, body, out any) int {
	h.t.Helper()

	var buf bytes.Buffer
	if body != nil {
		_ = json.NewEncoder(&buf).Encode(body)
	}

	req := httptest.NewRequest(method, path, &buf)
	req.RemoteAddr = "192.168.1.50:5000" // a LAN client
	req.Header.Set("Content-Type", "application/json")

	if token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}

	rec := httptest.NewRecorder()
	h.srv.ServeHTTP(rec, req)

	if out != nil && rec.Code < 300 && rec.Body.Len() > 0 {
		if err := json.Unmarshal(rec.Body.Bytes(), out); err != nil {
			h.t.Fatalf("%s %s: decoding %q: %v", method, path, rec.Body.String(), err)
		}
	}

	return rec.Code
}

func TestNodeLifecycle(t *testing.T) {
	h := newHarness(t)
	p := APIPrefix

	// Pair a node through the management API.
	var created struct {
		Node  NodeView `json:"node"`
		Token string   `json:"token"`
	}
	if code := h.call("POST", "/api/dht-nodes", "", map[string]string{"name": "vps-1"}, &created); code != http.StatusCreated {
		t.Fatalf("create: %d", code)
	}

	tok := created.Token
	if len(tok) < 40 || tok[:4] != TokenPrefix || created.Node.TokenHint != tok[len(tok)-4:] {
		t.Fatalf("token %q hint %q", tok, created.Node.TokenHint)
	}

	var stored Node
	h.db.First(&stored, created.Node.ID)

	if bytes.Contains(stored.TokenHash, []byte(tok)) || len(stored.TokenHash) != 32 {
		t.Fatal("token stored in clear")
	}

	// Hello: the node gets the main's crawl speed and file limit.
	var hello HelloResponse
	if code := h.call("POST", p+"/hello", tok, HelloRequest{Version: "test", Protocol: ProtocolVersion}, &hello); code != 200 {
		t.Fatalf("hello: %d", code)
	}

	if hello.Name != "vps-1" || hello.Settings.ScalingFactor != 3 || hello.Settings.SaveFilesThreshold != 50 {
		t.Fatalf("hello = %+v", hello)
	}

	if code := h.call("POST", p+"/hello", tok, HelloRequest{Protocol: 99}, nil); code != http.StatusConflict {
		t.Fatalf("wrong protocol: %d", code)
	}

	// Triage: unknown hashes are fetched.
	h1, h2 := protocol.ID{1}, protocol.ID{2}

	var tri TriageResponse
	h.call("POST", p+"/triage", tok, TriageRequest{Hashes: []protocol.ID{h1, h2}}, &tri)

	if len(tri.GetPeers) != 2 || len(tri.Scrape) != 0 {
		t.Fatalf("triage = %+v", tri)
	}

	// Torrents: one good, one bad (no name); the good one is kept.
	three := uint(3)
	good := Torrent{InfoHash: h1, Name: "Some.Show.S01", Size: 600, FilesStatus: "multi", FilesCount: &three,
		Files: []File{{0, "a.mkv", 100}, {1, "b.mkv", 200}, {2, "c.mkv", 300}}}
	bad := Torrent{InfoHash: h2, FilesStatus: "single"}

	var tr TorrentsResponse
	if code := h.call("POST", p+"/torrents", tok, TorrentsRequest{Torrents: []Torrent{good, bad}}, &tr); code != 200 || tr.Persisted != 1 {
		t.Fatalf("torrents: %d %+v", code, tr)
	}

	var files, sources int64
	h.db.Model(&model.TorrentFile{}).Where("info_hash = ?", h1).Count(&files)
	h.db.Model(&model.TorrentsTorrentSource{}).Where("info_hash = ? AND source = 'dht'", h1).Count(&sources)

	if files != 3 || sources != 1 {
		t.Fatalf("files=%d sources=%d", files, sources)
	}

	// Now the saved one needs a scrape.
	h.call("POST", p+"/triage", tok, TriageRequest{Hashes: []protocol.ID{h1}}, &tri)

	if len(tri.Scrape) != 1 || tri.Scrape[0] != h1 {
		t.Fatalf("triage after save = %+v", tri)
	}

	var sr ScrapesResponse
	h.call("POST", p+"/scrapes", tok, ScrapesRequest{Scrapes: []Scrape{{h1, 9, 4}, {h2, 1, 1}}}, &sr)

	if sr.Saved != 1 {
		t.Fatalf("scrapes = %+v", sr)
	}

	if code := h.call("POST", p+"/block", tok, BlockRequest{Hashes: []protocol.ID{h2}}, nil); code != http.StatusNoContent || len(h.block.blocked) != 1 {
		t.Fatalf("block: %d %v", code, h.block.blocked)
	}

	// Heartbeat stores stats; a per-node override and pause reach the node.
	speed, paused := 7, true
	if code := h.call("PATCH", "/api/dht-nodes/"+strconv.Itoa(created.Node.ID), "", Patch{ScalingFactor: &speed, Paused: &paused}, nil); code != 200 {
		t.Fatalf("patch: %d", code)
	}

	var hb HeartbeatResponse
	h.call("POST", p+"/heartbeat", tok, HeartbeatRequest{Version: "test", Stats: Stats{Buffered: 12, TorrentsSent: 1}}, &hb)

	if !hb.Settings.Paused || hb.Settings.ScalingFactor != 7 {
		t.Fatalf("heartbeat settings = %+v", hb.Settings)
	}

	// Paused: nothing to do, but buffered torrents still go in.
	h.call("POST", p+"/triage", tok, TriageRequest{Hashes: []protocol.ID{{9}}}, &tri)

	if len(tri.GetPeers)+len(tri.Scrape) != 0 {
		t.Fatalf("paused node got work: %+v", tri)
	}

	var list struct {
		Nodes []NodeView `json:"nodes"`
	}
	h.call("GET", "/api/dht-nodes", "", nil, &list)

	if len(list.Nodes) != 1 {
		t.Fatalf("list = %+v", list)
	}

	n := list.Nodes[0]

	var st Stats
	_ = json.Unmarshal(n.Stats, &st)

	if !n.Online || n.TorrentsTotal != 1 || n.TorrentsLastHour != 1 || n.ScrapesTotal != 1 || st.Buffered != 12 || n.LastAddress != "192.168.1.50" {
		t.Fatalf("node view = %+v stats %+v", n, st)
	}

	// A new token replaces the old one at once.
	var rot struct {
		Token string `json:"token"`
	}
	h.call("POST", "/api/dht-nodes/"+strconv.Itoa(n.ID)+"/token", "", nil, &rot)

	if code := h.call("POST", p+"/heartbeat", tok, HeartbeatRequest{}, nil); code != http.StatusUnauthorized {
		t.Fatalf("old token after rotate: %d", code)
	}

	if code := h.call("POST", p+"/heartbeat", rot.Token, HeartbeatRequest{}, nil); code != 200 {
		t.Fatalf("new token: %d", code)
	}

	// Removing the node revokes it.
	if code := h.call("DELETE", "/api/dht-nodes/"+strconv.Itoa(n.ID), "", nil, nil); code != http.StatusNoContent {
		t.Fatalf("delete: %d", code)
	}

	if code := h.call("POST", p+"/heartbeat", rot.Token, HeartbeatRequest{}, nil); code != http.StatusUnauthorized {
		t.Fatalf("token after delete: %d", code)
	}
}

func TestNodeCallsRefuseMissingAndBadTokens(t *testing.T) {
	h := newHarness(t)

	for name, tok := range map[string]string{
		"none":        "",
		"garbage":     "hello",
		"well-formed": TokenPrefix + "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
	} {
		if code := h.call("POST", APIPrefix+"/triage", tok, TriageRequest{}, nil); code != http.StatusUnauthorized {
			t.Errorf("%s: %d, want 401", name, code)
		}
	}
}

func TestNodeLimits(t *testing.T) {
	h := newHarness(t)
	// Slow refill, so the test does not depend on how fast calls run.
	h.api.rate, h.api.burst = 0.1, 5

	_, tok, err := h.store.Create(context.Background(), "limits")
	if err != nil {
		t.Fatal(err)
	}

	big := TriageRequest{Hashes: make([]protocol.ID, MaxTriageHashes+1)}
	if code := h.call("POST", APIPrefix+"/triage", tok, big, nil); code != http.StatusRequestEntityTooLarge {
		t.Fatalf("oversized triage: %d", code)
	}

	// Past the burst, a runaway node is slowed down.
	limited := false

	for range 10 {
		if h.call("POST", APIPrefix+"/heartbeat", tok, HeartbeatRequest{}, nil) == http.StatusTooManyRequests {
			limited = true
			break
		}
	}

	if !limited {
		t.Fatal("rate limit never applied")
	}
}

func TestToModelTrimsToMainLimits(t *testing.T) {
	five := uint(5)
	w := Torrent{InfoHash: protocol.ID{3}, Name: "x", FilesStatus: "multi", FilesCount: &five,
		Files:       []File{{0, "a", 1}, {1, "b", 1}, {2, "c", 1}, {3, "d", 1}, {4, "e", 1}},
		PieceLength: 1, Pieces: make([]byte, 20)}

	m, err := w.ToModel(2, false)
	if err != nil {
		t.Fatal(err)
	}

	if len(m.Files) != 2 || m.FilesStatus != model.FilesStatusOverThreshold || len(m.Pieces.Pieces) != 0 {
		t.Fatalf("model = %+v", m)
	}

	if len(m.Sources) != 1 || m.Sources[0].Source != "dht" {
		t.Fatalf("sources = %+v", m.Sources)
	}

	w.FilesStatus = "no_info"
	if _, err := w.ToModel(2, false); err == nil {
		t.Fatal("no_info accepted")
	}
}
