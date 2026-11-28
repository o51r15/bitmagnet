package dhtcrawler

import (
	"context"
	"testing"

	mi "github.com/anacrolix/torrent/metainfo"
	"github.com/bitmagnet-io/bitmagnet/internal/blocking"
	"github.com/bitmagnet-io/bitmagnet/internal/database/dao"
	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol/metainfo"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"go.uber.org/zap"
)

// passBlocking blocks nothing and records Block calls.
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

// A full round trip through the database: unknown hashes are fetched, saved
// torrents get files, a source and a classifier job, then need a scrape, and
// once scraped are left alone.
func TestDirectStoreRoundTrip(t *testing.T) {
	db := pgtest.New(t).Gorm
	q := dao.Use(db)
	bm := &passBlocking{}
	cfg := NewDefaultConfig()
	s := newDirectStore(cfg,
		lazy.New(func() (*dao.Query, error) { return q, nil }),
		lazy.New(func() (blocking.Manager, error) { return bm, nil }),
		nil, zap.NewNop().Sugar())
	defer s.cancel()

	ctx := context.Background()
	h1, h2 := protocol.ID{1}, protocol.ID{2}

	got, err := s.Triage(ctx, []protocol.ID{h1, h2})
	if err != nil {
		t.Fatal(err)
	}

	if got[h1] != TriageGetPeers || got[h2] != TriageGetPeers {
		t.Fatalf("unknown hashes: %v", got)
	}

	info := metainfo.Info{
		Name:        "Some.Show.S01.1080p",
		PieceLength: 1 << 20,
		Pieces:      make([]byte, 40),
		Files: []mi.FileInfo{
			{Path: []string{"e01.mkv"}, Length: 100},
			{Path: []string{"e02.mkv"}, Length: 200},
		},
	}

	t1, err := createTorrentModel(h1, info, true, cfg.SaveFilesThreshold)
	if err != nil {
		t.Fatal(err)
	}

	res, err := s.PersistTorrents(ctx, []model.Torrent{t1, t1})
	if err != nil || res.Persisted != 1 {
		t.Fatalf("persist: %+v %v", res, err)
	}

	var files, pieces, sources, jobs int64
	db.Model(&model.TorrentFile{}).Where("info_hash = ?", h1).Count(&files)
	db.Model(&model.TorrentPieces{}).Where("info_hash = ?", h1).Count(&pieces)
	db.Model(&model.TorrentsTorrentSource{}).Where("info_hash = ? AND source = 'dht'", h1).Count(&sources)
	db.Model(&model.QueueJob{}).Count(&jobs)

	if files != 2 || pieces != 1 || sources != 1 || jobs != 1 {
		t.Fatalf("files=%d pieces=%d sources=%d jobs=%d", files, pieces, sources, jobs)
	}

	got, _ = s.Triage(ctx, []protocol.ID{h1, h2})
	if got[h1] != TriageScrape || got[h2] != TriageGetPeers {
		t.Fatalf("after persist: %v", got)
	}

	// h2 is unknown: its scrape must not create a source row.
	n, err := s.PersistScrapes(ctx, []Scrape{{InfoHash: h1, Seeders: 5, Leechers: 2}, {InfoHash: h2, Seeders: 1}})
	if err != nil || n != 1 {
		t.Fatalf("scrapes: %d %v", n, err)
	}

	var src model.TorrentsTorrentSource
	db.Where("info_hash = ? AND source = 'dht'", h1).First(&src)

	if src.Seeders.Uint != 5 || src.Leechers.Uint != 2 {
		t.Fatalf("source = %+v", src)
	}

	db.Model(&model.TorrentsTorrentSource{}).Where("info_hash = ?", h2).Count(&sources)
	if sources != 0 {
		t.Fatal("scrape created a source for an unknown torrent")
	}

	got, _ = s.Triage(ctx, []protocol.ID{h1})
	if len(got) != 0 {
		t.Fatalf("fresh torrent not skipped: %v", got)
	}

	if err := s.Block(ctx, []protocol.ID{h2}); err != nil || len(bm.blocked) != 1 {
		t.Fatalf("block: %v %v", bm.blocked, err)
	}
}
