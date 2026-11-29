package dhtnodes

import (
	"context"
	"errors"
	"net/http"
	"sync"
	"sync/atomic"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/dhtcrawler"
	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"go.uber.org/zap"
)

// DefaultBuffer is how many torrents a node holds while the main is away.
const DefaultBuffer = 5000

// MaxBackoff is the longest a node waits between attempts to reach the main.
const MaxBackoff = 5 * time.Minute

// RemoteStore is the crawler's Store on a DHT node. Triage is asked of the
// main; torrents, scrapes and blocks are buffered and sent in batches, so a
// short outage of the main costs nothing. While the main cannot be reached
// the node fetches every new hash (its own bloom filter still skips repeats)
// and once the buffer is full it stops fetching meta info until there is
// room again.
type RemoteStore struct {
	client   *Client
	logger   *zap.SugaredLogger
	capacity int

	mu       sync.Mutex
	torrents []Torrent
	scrapes  []Scrape
	blocks   []protocol.ID
	lastErr  string

	wake     chan struct{}
	down     atomic.Bool
	fatal    chan error
	fatalSet sync.Once

	torrentsSent   atomic.Int64
	scrapesSent    atomic.Int64
	triageRequests atomic.Int64
	failedRequests atomic.Int64
	dropped        atomic.Int64
	metaPaused     atomic.Bool

	// sleep is replaceable in tests.
	sleep func(ctx context.Context, d time.Duration) bool
}

var _ dhtcrawler.Store = (*RemoteStore)(nil)

func NewRemoteStore(client *Client, capacity int, logger *zap.SugaredLogger) *RemoteStore {
	if capacity <= 0 {
		capacity = DefaultBuffer
	}

	return &RemoteStore{
		client:   client,
		logger:   logger.Named("dht_node"),
		capacity: capacity,
		wake:     make(chan struct{}, 1),
		fatal:    make(chan error, 1),
		sleep:    sleepCtx,
	}
}

func sleepCtx(ctx context.Context, d time.Duration) bool {
	t := time.NewTimer(d)
	defer t.Stop()

	select {
	case <-ctx.Done():
		return false
	case <-t.C:
		return true
	}
}

// Fatal delivers an error that retrying cannot fix (revoked token, version
// mismatch). The node stops when it arrives.
func (r *RemoteStore) Fatal() <-chan error { return r.fatal }

func (r *RemoteStore) setFatal(err error) {
	r.fatalSet.Do(func() { r.fatal <- err })
}

func (r *RemoteStore) noteError(err error) {
	r.failedRequests.Add(1)
	r.mu.Lock()
	r.lastErr = err.Error()
	r.mu.Unlock()

	if IsFatal(err) {
		r.setFatal(err)
	}
}

// MarkUp records that the main answered (the heartbeat calls this). The last
// error is cleared, so the UI shows a problem only while it is still current;
// FailedRequests keeps the count.
func (r *RemoteStore) MarkUp() {
	r.mu.Lock()
	r.lastErr = ""
	r.mu.Unlock()

	if r.down.Swap(false) {
		r.logger.Infow("main is reachable again")
		r.poke()
	}
}

func (r *RemoteStore) markDown(err error) {
	if !r.down.Swap(true) {
		r.logger.Warnw("cannot reach the main; buffering", "error", err)
	}
}

func (r *RemoteStore) poke() {
	select {
	case r.wake <- struct{}{}:
	default:
	}
}

func (r *RemoteStore) buffered() int {
	r.mu.Lock()
	defer r.mu.Unlock()

	return len(r.torrents)
}

func (r *RemoteStore) Triage(ctx context.Context, hashes []protocol.ID) (map[protocol.ID]dhtcrawler.TriageAction, error) {
	full := r.buffered() >= r.capacity
	if r.metaPaused.Swap(full) != full {
		if full {
			r.logger.Warnw("buffer full; pausing meta info fetching until the main catches up", "capacity", r.capacity)
		} else {
			r.logger.Infow("buffer has room again; fetching meta info")
		}
	}

	if full {
		return map[protocol.ID]dhtcrawler.TriageAction{}, nil
	}

	if !r.down.Load() {
		out := make(map[protocol.ID]dhtcrawler.TriageAction, len(hashes))

		err := forChunks(hashes, MaxTriageHashes, func(chunk []protocol.ID) error {
			r.triageRequests.Add(1)

			res, err := r.client.Triage(ctx, TriageRequest{Hashes: chunk})
			if err != nil {
				return err
			}

			for _, h := range res.GetPeers {
				out[h] = dhtcrawler.TriageGetPeers
			}

			for _, h := range res.Scrape {
				out[h] = dhtcrawler.TriageScrape
			}

			return nil
		})
		if err == nil {
			return out, nil
		}

		r.noteError(err)

		if IsFatal(err) || ctx.Err() != nil {
			return nil, err
		}

		r.markDown(err)
	}

	// The main is away: fetch everything new and let the main sort it out.
	out := make(map[protocol.ID]dhtcrawler.TriageAction, len(hashes))
	for _, h := range hashes {
		out[h] = dhtcrawler.TriageGetPeers
	}

	return out, nil
}

func forChunks(hashes []protocol.ID, size int, fn func([]protocol.ID) error) error {
	for start := 0; start < len(hashes); start += size {
		if err := fn(hashes[start:min(start+size, len(hashes))]); err != nil {
			return err
		}
	}

	return nil
}

func (r *RemoteStore) PersistTorrents(_ context.Context, torrents []model.Torrent) (dhtcrawler.PersistResult, error) {
	r.mu.Lock()
	room := max(r.capacity-len(r.torrents), 0)
	n := min(room, len(torrents))

	for _, t := range torrents[:n] {
		r.torrents = append(r.torrents, TorrentFromModel(t))
	}

	ready := len(r.torrents) >= MaxTorrents
	r.mu.Unlock()

	if lost := len(torrents) - n; lost > 0 {
		r.dropped.Add(int64(lost))
	}

	if ready {
		r.poke()
	}

	return dhtcrawler.PersistResult{Persisted: n}, nil
}

func (r *RemoteStore) PersistScrapes(_ context.Context, scrapes []dhtcrawler.Scrape) (int, error) {
	r.mu.Lock()
	room := max(4*r.capacity-len(r.scrapes), 0)
	n := min(room, len(scrapes))

	for _, s := range scrapes[:n] {
		r.scrapes = append(r.scrapes, Scrape{InfoHash: s.InfoHash, Seeders: s.Seeders, Leechers: s.Leechers})
	}
	r.mu.Unlock()

	return n, nil
}

func (r *RemoteStore) Block(_ context.Context, hashes []protocol.ID) error {
	r.mu.Lock()
	if len(r.blocks) < 10*MaxBlock {
		r.blocks = append(r.blocks, hashes...)
	}
	r.mu.Unlock()

	return nil
}

// RunSender sends buffered batches to the main until ctx ends: torrents
// first, so the main knows a torrent before its scrape arrives. A failed send
// waits 1s, 2s, 4s ... up to MaxBackoff before trying again.
func (r *RemoteStore) RunSender(ctx context.Context) {
	backoff := time.Duration(0)

	for {
		err := r.flushOnce(ctx)

		switch {
		case ctx.Err() != nil:
			return
		case err != nil:
			r.noteError(err)

			if IsFatal(err) {
				return
			}

			r.markDown(err)

			backoff = min(max(2*backoff, time.Second), MaxBackoff)
			r.logger.Debugw("send failed; retrying", "in", backoff, "error", err)

			if !r.sleep(ctx, backoff) {
				return
			}

			continue
		default:
			backoff = 0
		}

		t := time.NewTimer(2 * time.Second)
		select {
		case <-ctx.Done():
			t.Stop()
			return
		case <-r.wake:
		case <-t.C:
		}

		t.Stop()
	}
}

// Drain sends everything buffered, for a clean shutdown. It gives up when ctx
// ends or a send fails.
func (r *RemoteStore) Drain(ctx context.Context) error {
	for {
		r.mu.Lock()
		empty := len(r.torrents) == 0 && len(r.scrapes) == 0 && len(r.blocks) == 0
		r.mu.Unlock()

		if empty {
			return nil
		}

		if err := r.flushOnce(ctx); err != nil {
			return err
		}
	}
}

// flushOnce sends at most one batch of each kind. It returns nil when nothing
// went wrong (including when there was nothing to send).
func (r *RemoteStore) flushOnce(ctx context.Context) error {
	if err := r.sendTorrents(ctx); err != nil {
		return err
	}

	if err := r.sendScrapes(ctx); err != nil {
		return err
	}

	return r.sendBlocks(ctx)
}

// rejected reports a reply that says the batch itself is bad; sending it again
// would fail forever, so it is dropped.
func rejected(err error) bool {
	var se *StatusError
	if !errors.As(err, &se) || se.Fatal() {
		return false
	}

	return se.Status >= 400 && se.Status < 500 && se.Status != http.StatusTooManyRequests
}

func (r *RemoteStore) sendTorrents(ctx context.Context) error {
	r.mu.Lock()
	batch := append([]Torrent(nil), r.torrents[:min(MaxTorrents, len(r.torrents))]...)
	r.mu.Unlock()

	if len(batch) == 0 {
		return nil
	}

	res, err := r.client.Torrents(ctx, TorrentsRequest{Torrents: batch})
	if err != nil && !rejected(err) {
		return err
	}

	if err != nil {
		r.logger.Errorw("main rejected a batch of torrents; dropping it", "count", len(batch), "error", err)
		r.dropped.Add(int64(len(batch)))
	} else {
		r.torrentsSent.Add(int64(len(batch)))

		if res.SkippedStorageLimit > 0 {
			r.logger.Warnw("main is at its storage limit; torrents were not saved", "count", res.SkippedStorageLimit)
		}
	}

	r.mu.Lock()
	r.torrents = r.torrents[len(batch):]
	r.mu.Unlock()
	r.MarkUp()

	return nil
}

func (r *RemoteStore) sendScrapes(ctx context.Context) error {
	r.mu.Lock()
	batch := append([]Scrape(nil), r.scrapes[:min(MaxScrapes, len(r.scrapes))]...)
	r.mu.Unlock()

	if len(batch) == 0 {
		return nil
	}

	if _, err := r.client.Scrapes(ctx, ScrapesRequest{Scrapes: batch}); err != nil {
		if !rejected(err) {
			return err
		}

		r.logger.Errorw("main rejected a batch of scrapes; dropping it", "count", len(batch), "error", err)
	} else {
		r.scrapesSent.Add(int64(len(batch)))
	}

	r.mu.Lock()
	r.scrapes = r.scrapes[len(batch):]
	r.mu.Unlock()

	return nil
}

func (r *RemoteStore) sendBlocks(ctx context.Context) error {
	r.mu.Lock()
	batch := append([]protocol.ID(nil), r.blocks[:min(MaxBlock, len(r.blocks))]...)
	r.mu.Unlock()

	if len(batch) == 0 {
		return nil
	}

	if err := r.client.Block(ctx, BlockRequest{Hashes: batch}); err != nil && !rejected(err) {
		return err
	}

	r.mu.Lock()
	r.blocks = r.blocks[len(batch):]
	r.mu.Unlock()

	return nil
}

// Stats fills in the buffer and traffic figures for a heartbeat.
func (r *RemoteStore) Stats(s Stats) Stats {
	r.mu.Lock()
	s.Buffered = len(r.torrents)
	s.LastError = r.lastErr
	r.mu.Unlock()

	s.BufferCapacity = r.capacity
	s.TorrentsSent = r.torrentsSent.Load()
	s.ScrapesSent = r.scrapesSent.Load()
	s.TriageRequests = r.triageRequests.Load()
	s.FailedRequests = r.failedRequests.Load()
	s.Dropped = r.dropped.Load()
	s.MetaInfoPaused = r.metaPaused.Load()
	s.MainReachable = !r.down.Load()

	return s
}
