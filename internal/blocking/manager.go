package blocking

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"io"
	"maps"
	"slices"
	"sync"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/bloom"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

type Manager interface {
	Filter(ctx context.Context, hashes []protocol.ID) ([]protocol.ID, error)
	Block(ctx context.Context, hashes []protocol.ID, flush bool) error
	Flush(ctx context.Context) error
}

type manager struct {
	mutex         sync.Mutex
	pool          *pgxpool.Pool
	buffer        map[protocol.ID]struct{}
	filter        *bloom.StableBloomFilter
	maxBufferSize int
	lastFlushedAt time.Time
	maxFlushWait  time.Duration
}

func (m *manager) Filter(ctx context.Context, hashes []protocol.ID) ([]protocol.ID, error) {
	m.mutex.Lock()
	defer m.mutex.Unlock()

	if m.filter == nil || m.shouldFlush() {
		if flushErr := m.flush(ctx); flushErr != nil {
			return nil, flushErr
		}
	}

	filtered := make([]protocol.ID, 0, len(hashes))

	for _, hash := range hashes {
		if _, ok := m.buffer[hash]; ok {
			continue
		}

		if m.filter.Test(hash[:]) {
			continue
		}

		filtered = append(filtered, hash)
	}

	return filtered, nil
}

func (m *manager) Block(ctx context.Context, hashes []protocol.ID, flush bool) error {
	m.mutex.Lock()
	defer m.mutex.Unlock()

	for _, hash := range hashes {
		m.buffer[hash] = struct{}{}
	}

	if flush || m.shouldFlush() {
		if flushErr := m.flush(ctx); flushErr != nil {
			return flushErr
		}
	}

	return nil
}

func (m *manager) Flush(ctx context.Context) error {
	m.mutex.Lock()
	defer m.mutex.Unlock()

	if len(m.buffer) == 0 {
		return nil
	}

	return m.flush(ctx)
}

const blockedTorrentsBloomFilterKey = "blocked_torrents"

func (m *manager) flush(ctx context.Context) error {
	hashes := slices.Collect(maps.Keys(m.buffer))

	tx, err := m.pool.BeginTx(ctx, pgx.TxOptions{
		AccessMode: pgx.ReadWrite,
	})
	if err != nil {
		return fmt.Errorf("failed to begin transaction: %w", err)
	}

	defer func() {
		_ = tx.Rollback(ctx)
	}()

	// Serialize flushes across every process sharing this database (the main
	// instance and the DHT sidecar each run their own manager). Without it, two
	// concurrent flushes read the same filter, each add their own hashes, and
	// the later commit either fails with "tuple concurrently updated" or
	// silently drops the other's hashes; on first run both also try to insert
	// the bloom_filters row. The lock is released when the transaction ends.
	if _, err := tx.Exec(ctx, "SELECT pg_advisory_xact_lock(hashtext($1))",
		"bloom_filters:"+blockedTorrentsBloomFilterKey); err != nil {
		return fmt.Errorf("failed to acquire bloom filter lock: %w", err)
	}

	if len(hashes) > 0 {
		_, err = tx.Exec(ctx, "DELETE FROM torrents WHERE info_hash = any($1)", hashes)
		if err != nil {
			return fmt.Errorf("failed to delete from torrents table: %w", err)
		}
	}

	bf := bloom.NewDefaultStableBloomFilter()

	lobs := tx.LargeObjects()

	found := false

	var oid uint32

	var nullOid sql.NullInt32

	err = tx.QueryRow(ctx, "SELECT oid FROM bloom_filters WHERE key = $1", blockedTorrentsBloomFilterKey).
		Scan(&nullOid)
	if err == nil {
		found = true

		if nullOid.Valid {
			oid = uint32(nullOid.Int32)

			if err := readFilter(ctx, lobs, oid, bf); err != nil {
				return err
			}
		}
	} else if !errors.Is(err, pgx.ErrNoRows) {
		return fmt.Errorf("failed to get bloom filter object ID: %w", err)
	}

	if oid == 0 {
		// Create a new Large Object.
		// We pass 0, so the DB can pick an available oid for us.
		oid, err = lobs.Create(ctx, 0)
		if err != nil {
			return fmt.Errorf("failed to create large object: %w", err)
		}
	}

	if err := addHashes(bf, hashes); err != nil {
		return err
	}

	obj, err := lobs.Open(ctx, oid, pgx.LargeObjectModeWrite)
	if err != nil {
		return fmt.Errorf("failed to open large object for writing: %w", err)
	}

	_, err = bf.WriteTo(obj)
	if err != nil {
		return fmt.Errorf("failed to write to large object: %w", err)
	}

	now := time.Now()
	if !found {
		_, err = tx.Exec(ctx,
			"INSERT INTO bloom_filters (key, oid, created_at, updated_at) VALUES ($1, $2, $3, $4)",
			blockedTorrentsBloomFilterKey, oid, now, now)
		if err != nil {
			return fmt.Errorf("failed to save new bloom filter record: %w", err)
		}
	} else if !nullOid.Valid {
		_, err = tx.Exec(ctx,
			"UPDATE bloom_filters SET oid = $1, updated_at = $2 WHERE key = $3",
			oid, now, blockedTorrentsBloomFilterKey)
		if err != nil {
			return fmt.Errorf("failed to update bloom filter record: %w", err)
		}
	}

	err = tx.Commit(ctx)
	if err != nil {
		return fmt.Errorf("failed to commit transaction: %w", err)
	}

	m.buffer = make(map[protocol.ID]struct{})
	m.filter = bf
	m.lastFlushedAt = now

	return nil
}

func (m *manager) shouldFlush() bool {
	return len(m.buffer) >= m.maxBufferSize || time.Since(m.lastFlushedAt) >= m.maxFlushWait
}

// readFilter loads the saved filter into bf. It fails unless the whole object
// was read: a filter loaded only in part (its header but not its cells, say
// when the connection drops during shutdown) panics on the next Add, and
// writing it back would replace the saved blocklist.
func readFilter(ctx context.Context, lobs pgx.LargeObjects, oid uint32, bf *bloom.StableBloomFilter) error {
	obj, err := lobs.Open(ctx, oid, pgx.LargeObjectModeRead)
	if err != nil {
		return fmt.Errorf("failed to open large object for reading: %w", err)
	}
	defer obj.Close()

	size, err := obj.Seek(0, io.SeekEnd)
	if err != nil {
		return fmt.Errorf("failed to size the saved bloom filter: %w", err)
	}

	if _, err := obj.Seek(0, io.SeekStart); err != nil {
		return fmt.Errorf("failed to rewind the saved bloom filter: %w", err)
	}

	n, err := bf.ReadFrom(obj)
	if err != nil {
		return fmt.Errorf("failed to read current bloom filter: %w", err)
	}

	if n != size || bf.Cells() == 0 {
		return fmt.Errorf("saved bloom filter is incomplete: read %d of %d bytes, %d cells", n, size, bf.Cells())
	}

	return nil
}

// addHashes adds the hashes to bf, turning a panic inside the filter library
// (an inconsistent filter) into an error so a flush fails instead of crashing
// the process, and nothing is written back.
func addHashes(bf *bloom.StableBloomFilter, hashes []protocol.ID) (err error) {
	defer func() {
		if r := recover(); r != nil {
			err = fmt.Errorf("bloom filter is inconsistent: %v", r)
		}
	}()

	for _, hash := range hashes {
		bf.Add(hash[:])
	}

	return nil
}
