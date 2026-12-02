package metadatabacklog

import (
	"context"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/bitmagnet-io/bitmagnet/internal/testutil/pgtest"
	"gorm.io/gorm"
)

func TestTitleKey(t *testing.T) {
	same := [][2]string{
		{"The.Simpsons.S24E12.720p.WEB-DL", "The Simpsons S07E23 Much Apu About Nothing 720p"},
		{"Stephen.Colbert.2018.03.01.Guest.720p", "Stephen.Colbert.2019.11.05.Guest.1080p"},
	}

	for _, p := range same {
		if a, b := TitleKey("tv_show", p[0]), TitleKey("tv_show", p[1]); a != b {
			t.Errorf("same show, different keys: %q %q", a, b)
		}
	}

	if TitleKey("tv_show", "Family.Guy.S01E01") == TitleKey("tv_show", "The.Simpsons.S01E01") {
		t.Error("two shows must not share a key")
	}

	if TitleKey("movie", "Heat.1995.1080p") == TitleKey("tv_show", "Heat.1995.1080p") {
		t.Error("the content type is part of the key")
	}

	if a, b := TitleKey("ebook", "Andy Weir - Project Hail Mary (2021) [EPUB]"), TitleKey("ebook", "Andy Weir - Project Hail Mary.epub"); a != b {
		t.Errorf("two releases of one book should share a key: %q %q", a, b)
	}
}

func TestDueInTitleOrder(t *testing.T) {
	db := pgtest.New(t).Gorm
	s := Store{DB: lazy.New(func() (*gorm.DB, error) { return db, nil })}
	ctx := context.Background()

	names := map[byte]string{
		1: "Family.Guy.S01E01.720p",
		2: "The.Simpsons.S01E01.720p",
		3: "Family.Guy.S01E02.720p",
		4: "The.Simpsons.S01E02.720p",
		5: "Family.Guy.S01E03.720p",
	}

	for b := byte(1); b <= 5; b++ {
		mustExec(t, db, `INSERT INTO torrents (info_hash, name, size, private, created_at, updated_at) VALUES (?, ?, 1, false, now(), now())`, hash(b), names[b])
		mustExec(t, db, `INSERT INTO torrent_contents (info_hash, content_type, created_at, updated_at) VALUES (?, 'tv_show', now(), now())`, hash(b))
		// Interleaved arrival, as a re-check would add them.
		mustExec(t, db, `INSERT INTO metadata_backlog (info_hash, content_type, reason, added_at) VALUES (?, 'tv_show', 'recheck', now() + make_interval(secs => ?))`, hash(b), int(b))
	}

	n, err := s.KeyPending(ctx, 100)
	if err != nil || n != 5 {
		t.Fatalf("keyed %d: %v", n, err)
	}

	if n, _ := s.KeyPending(ctx, 100); n != 0 {
		t.Fatalf("keys are filled once, keyed %d again", n)
	}

	if n, err := s.SizeGroups(ctx, 100); err != nil || n != 2 {
		t.Fatalf("sized %d titles: %v (want 2)", n, err)
	}

	if n, _ := s.SizeGroups(ctx, 100); n != 0 {
		t.Fatalf("groups are sized once, sized %d again", n)
	}

	due, err := s.Due(ctx, 10, []string{"tv_show"})
	if err != nil || len(due) != 5 {
		t.Fatalf("due: %v %v", due, err)
	}

	pos := map[protocol.ID]int{}
	for i, h := range due {
		pos[h] = i
	}

	// Each show's torrents come up next to each other, the bigger group first.
	guy := []int{pos[hash(1)], pos[hash(3)], pos[hash(5)]}
	simpsons := []int{pos[hash(2)], pos[hash(4)]}

	if spread(guy) != 2 || spread(simpsons) != 1 || max(guy[0], guy[1], guy[2]) > min(simpsons[0], simpsons[1]) {
		t.Errorf("Family Guy (3) should come before The Simpsons (2), each together: order %v", due)
	}

	// A torrent joining a title later re-sizes that whole group.
	mustExec(t, db, `INSERT INTO torrents (info_hash, name, size, private, created_at, updated_at) VALUES (?, 'The.Simpsons.S01E03.720p', 1, false, now(), now())`, hash(6))
	mustExec(t, db, `INSERT INTO torrent_contents (info_hash, content_type, created_at, updated_at) VALUES (?, 'tv_show', now(), now())`, hash(6))
	mustExec(t, db, `INSERT INTO metadata_backlog (info_hash, content_type, reason) VALUES (?, 'tv_show', 'recheck')`, hash(6))

	_, _ = s.KeyPending(ctx, 100)
	_, _ = s.SizeGroups(ctx, 100)

	var size int
	if err := db.Raw(`SELECT group_size FROM metadata_backlog WHERE info_hash = ?`, hash(2)).Scan(&size).Error; err != nil || size != 3 {
		t.Errorf("The Simpsons should now count 3: %d %v", size, err)
	}

	// Every asked-for type is listed, in order, even with nothing waiting.
	byType, err := s.CountsByType(ctx, []string{"movie", "tv_show"})
	if err != nil || len(byType) != 2 || byType[0].Type != "movie" || byType[0].Waiting != 0 ||
		byType[1].Waiting != 6 || byType[1].Titles != 2 || byType[1].NoMatch != 0 {
		t.Errorf("counts by type: %+v %v", byType, err)
	}
}

func spread(xs []int) int {
	lo, hi := xs[0], xs[0]
	for _, x := range xs {
		lo, hi = min(lo, x), max(hi, x)
	}

	return hi - lo
}
