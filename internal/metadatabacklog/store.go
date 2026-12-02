package metadatabacklog

import (
	"context"
	"fmt"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/lazy"
	"github.com/bitmagnet-io/bitmagnet/internal/metadataagents"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"gorm.io/gorm"
)

// Reasons a torrent entered the backlog.
const (
	ReasonImport   = "import"
	ReasonBackfill = "backfill"
	ReasonRecheck  = "recheck"
	ReasonWaiting  = "agent_limit" // its agent reached the daily limit
)

// Store reads and writes the metadata_backlog table.
type Store struct {
	DB lazy.Lazy[*gorm.DB]
}

// unmatchedSQL selects torrents of an eligible type with no metadata match on
// any of their content rows.
const unmatchedSQL = `
FROM torrent_contents c
WHERE c.content_id IS NULL
  AND c.content_type IN ?
  AND NOT EXISTS (
    SELECT 1 FROM torrent_contents m
    WHERE m.info_hash = c.info_hash AND m.content_id IS NOT NULL
  )`

// EnqueueHashes adds the given torrents if they are eligible and unmatched.
func (s Store) EnqueueHashes(ctx context.Context, hashes []protocol.ID, reason string) (int64, error) {
	if len(hashes) == 0 {
		return 0, nil
	}

	db, err := s.DB.Get()
	if err != nil {
		return 0, err
	}

	res := db.WithContext(ctx).Exec(`
INSERT INTO metadata_backlog (info_hash, content_type, reason)
SELECT DISTINCT ON (c.info_hash) c.info_hash, c.content_type, ?`+unmatchedSQL+`
  AND c.info_hash IN ?
ON CONFLICT (info_hash) DO NOTHING`, reason, metadataagents.EligibleTypes(), hashes)

	return res.RowsAffected, res.Error
}

// notQueuedSQL narrows unmatchedSQL to torrents not in the backlog yet.
const notQueuedSQL = `
  AND NOT EXISTS (SELECT 1 FROM metadata_backlog b WHERE b.info_hash = c.info_hash)`

// CountNotQueued reports how many unmatched torrents of the given types are
// not in the backlog yet: what QueueUnmatched would add.
func (s Store) CountNotQueued(ctx context.Context, types []string) (int64, error) {
	if len(types) == 0 {
		return 0, nil
	}

	db, err := s.DB.Get()
	if err != nil {
		return 0, err
	}

	var n int64
	err = db.WithContext(ctx).Raw(`SELECT count(DISTINCT c.info_hash)`+unmatchedSQL+notQueuedSQL, types).Scan(&n).Error

	return n, err
}

// QueueUnmatched adds every unmatched torrent of the given types that is not
// in the backlog yet.
func (s Store) QueueUnmatched(ctx context.Context, types []string, reason string) (int64, error) {
	if len(types) == 0 {
		return 0, nil
	}

	db, err := s.DB.Get()
	if err != nil {
		return 0, err
	}

	res := db.WithContext(ctx).Exec(`
INSERT INTO metadata_backlog (info_hash, content_type, reason)
SELECT DISTINCT ON (c.info_hash) c.info_hash, c.content_type, ?`+unmatchedSQL+notQueuedSQL+`
ON CONFLICT (info_hash) DO NOTHING`, reason, types)

	return res.RowsAffected, res.Error
}

// CountNoMatch reports how many torrents of the given types are parked as
// no_match: what RetryNoMatch would put back in line.
func (s Store) CountNoMatch(ctx context.Context, types []string) (int64, error) {
	if len(types) == 0 {
		return 0, nil
	}

	db, err := s.DB.Get()
	if err != nil {
		return 0, err
	}

	var n int64
	err = db.WithContext(ctx).Raw(`SELECT count(*) FROM metadata_backlog
WHERE state = 'no_match' AND content_type IN ?`, types).Scan(&n).Error

	return n, err
}

// RetryNoMatch puts torrents of the given types parked as no_match back in
// line, and has the agents ask again rather than answer from remembered misses.
func (s Store) RetryNoMatch(ctx context.Context, types []string) (int64, error) {
	if len(types) == 0 {
		return 0, nil
	}

	db, err := s.DB.Get()
	if err != nil {
		return 0, err
	}

	metadataagents.ForgetMisses()

	res := db.WithContext(ctx).Exec(`UPDATE metadata_backlog
SET state = 'waiting', attempts = 0, next_attempt_at = now()
WHERE state = 'no_match' AND content_type IN ?`, types)

	return res.RowsAffected, res.Error
}

// Due returns up to n torrents of the given content types whose next lookup is
// due, biggest title groups first and each title's torrents together, so one
// lookup covers as many torrents as possible (see metadataagents: shared
// lookups and remembered misses). Torrents not grouped yet come last.
func (s Store) Due(ctx context.Context, n int, types []string) ([]protocol.ID, error) {
	if len(types) == 0 {
		return nil, nil
	}

	db, err := s.DB.Get()
	if err != nil {
		return nil, err
	}

	var rows []struct{ InfoHash protocol.ID }
	err = db.WithContext(ctx).Raw(`SELECT info_hash FROM metadata_backlog
WHERE state = 'waiting' AND next_attempt_at <= now() AND content_type IN ?
ORDER BY group_size DESC NULLS LAST, title_key, next_attempt_at
LIMIT ?`, types, n).Scan(&rows).Error

	out := make([]protocol.ID, 0, len(rows))
	for _, r := range rows {
		out = append(out, r.InfoHash)
	}

	return out, err
}

// Settle removes matched torrents from the backlog and schedules the rest:
// first retry after 7 days, second after 30, then parked as no_match until
// someone asks for a re-check. It returns how many matched.
func (s Store) Settle(ctx context.Context, hashes []protocol.ID) (int64, error) {
	if len(hashes) == 0 {
		return 0, nil
	}

	db, err := s.DB.Get()
	if err != nil {
		return 0, err
	}

	var matched int64

	err = db.WithContext(ctx).Transaction(func(tx *gorm.DB) error {
		del := tx.Exec(`DELETE FROM metadata_backlog
WHERE info_hash IN ?
  AND EXISTS (SELECT 1 FROM torrent_contents c WHERE c.info_hash = metadata_backlog.info_hash AND c.content_id IS NOT NULL)`, hashes)
		if del.Error != nil {
			return del.Error
		}

		matched = del.RowsAffected

		// Rows just deferred to a later time (agent at its daily limit) are
		// left alone: that was not a failed lookup.
		return tx.Exec(`UPDATE metadata_backlog SET
  last_attempt_at = now(),
  attempts = attempts + 1,
  state = CASE WHEN attempts >= 2 THEN 'no_match' ELSE 'waiting' END,
  next_attempt_at = now() + CASE WHEN attempts = 0 THEN interval '7 days' ELSE interval '30 days' END
WHERE info_hash IN ? AND next_attempt_at <= now()`, hashes).Error
	})

	return matched, err
}

// Defer parks torrents until their metadata agent is available again. It adds
// them when they are not in the backlog yet, whatever their content type.
func (s Store) Defer(ctx context.Context, hashes []protocol.ID, until time.Time) error {
	if len(hashes) == 0 {
		return nil
	}

	db, err := s.DB.Get()
	if err != nil {
		return err
	}

	return db.WithContext(ctx).Exec(`
INSERT INTO metadata_backlog (info_hash, content_type, reason, next_attempt_at)
SELECT DISTINCT ON (c.info_hash) c.info_hash, coalesce(c.content_type, 'movie'), ?, ?
FROM torrent_contents c
WHERE c.info_hash IN ?
ON CONFLICT (info_hash) DO UPDATE SET next_attempt_at = EXCLUDED.next_attempt_at, state = 'waiting'`,
		ReasonWaiting, until, hashes).Error
}

// RetrySoon puts torrents back in line after a lookup error that was not
// their fault (provider down, network). It does not count as an attempt.
func (s Store) RetrySoon(ctx context.Context, hashes []protocol.ID) error {
	if len(hashes) == 0 {
		return nil
	}

	db, err := s.DB.Get()
	if err != nil {
		return err
	}

	return db.WithContext(ctx).Exec(`UPDATE metadata_backlog SET next_attempt_at = now() + interval '15 minutes'
WHERE info_hash IN ?`, hashes).Error
}

// liveWaitGrace is how long a due classification job may sit before the
// backlog gives way to it: a job that just arrived is usually picked up
// within seconds.
const liveWaitGrace = 30 * time.Second

// LiveWorkWaiting is true when the normal classification queue has a job that
// has been due for liveWaitGrace and is not running yet: the live workers are
// all busy, so the backlog gives way.
//
// A running job keeps status 'pending' and is held with FOR UPDATE by the
// queue server until it finishes. FOR KEY SHARE SKIP LOCKED passes over those
// rows, so a job that is already running does not count as waiting. (KEY
// SHARE is the weakest row lock and is held only for this statement.)
func (s Store) LiveWorkWaiting(ctx context.Context) (bool, error) {
	db, err := s.DB.Get()
	if err != nil {
		return false, err
	}

	var found []int
	err = db.WithContext(ctx).Raw(`SELECT 1 FROM queue_jobs
WHERE queue = 'process_torrent' AND status IN ('pending', 'retry') AND run_after <= now() - ?::interval
LIMIT 1
FOR KEY SHARE SKIP LOCKED`, fmt.Sprintf("%d seconds", int(liveWaitGrace.Seconds()))).Scan(&found).Error

	return len(found) > 0, err
}

// Counts summarises the backlog of the given types.
type Counts struct {
	Waiting int64 `json:"waiting"`
	Due     int64 `json:"due"`
	NoMatch int64 `json:"noMatch"`
}

func (s Store) Counts(ctx context.Context, types []string) (Counts, error) {
	if len(types) == 0 {
		return Counts{}, nil
	}

	db, err := s.DB.Get()
	if err != nil {
		return Counts{}, err
	}

	var c Counts
	err = db.WithContext(ctx).Raw(`SELECT
  count(*) FILTER (WHERE state = 'waiting') AS waiting,
  count(*) FILTER (WHERE state = 'waiting' AND next_attempt_at <= now()) AS due,
  count(*) FILTER (WHERE state = 'no_match') AS no_match
FROM metadata_backlog WHERE content_type IN ?`, types).Scan(&c).Error

	return c, err
}
