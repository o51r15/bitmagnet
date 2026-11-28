package dbimport

import (
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strings"
	"sync/atomic"
	"time"
)

// Upload is a file waiting to be imported. It is written once, analysed,
// and read again by the import, then deleted.
type Upload struct {
	ID          string     `json:"id"`
	FileName    string     `json:"fileName"`
	Size        int64      `json:"size"`
	Created     time.Time  `json:"created"`
	Format      Format     `json:"format"`
	Compression string     `json:"compression,omitempty"`
	Analysis    *Analysis  `json:"analysis,omitempty"`
	Error       string     `json:"error,omitempty"`
	Finished    *time.Time `json:"-"`
}

// ErrTooLarge means the upload passed the configured size limit.
var ErrTooLarge = errors.New("the file is larger than the upload limit")

var uploadIDRe = regexp.MustCompile(`^[0-9a-f]{16}$`)

type uploadStore struct {
	dir   string
	limit int64 // 0: no limit
}

func newUploadStore(dir string, limit int64) uploadStore {
	if dir == "" {
		dir = filepath.Join(os.TempDir(), "bitmagnet-imports")
	}

	return uploadStore{dir: dir, limit: limit}
}

func (s uploadStore) dataPath(id string) string { return filepath.Join(s.dir, id+".data") }
func (s uploadStore) metaPath(id string) string { return filepath.Join(s.dir, id+".json") }

// clear removes everything left from before a restart.
func (s uploadStore) clear() error {
	entries, err := os.ReadDir(s.dir)
	if errors.Is(err, os.ErrNotExist) {
		return nil
	}

	if err != nil {
		return err
	}

	for _, e := range entries {
		if strings.HasSuffix(e.Name(), ".data") || strings.HasSuffix(e.Name(), ".json") || strings.HasSuffix(e.Name(), ".part") {
			_ = os.Remove(filepath.Join(s.dir, e.Name()))
		}
	}

	return nil
}

type limitedReader struct {
	r     io.Reader
	n     int64
	limit int64
}

func (l *limitedReader) Read(p []byte) (int, error) {
	n, err := l.r.Read(p)
	l.n += int64(n)

	if l.limit > 0 && l.n > l.limit {
		return n, ErrTooLarge
	}

	return n, err
}

// save writes an uploaded file. Compressed SQLite files are unpacked, since
// SQLite needs to read the file directly.
func (s uploadStore) save(name string, r io.Reader) (Upload, error) {
	if err := os.MkdirAll(s.dir, 0o700); err != nil {
		return Upload{}, fmt.Errorf("creating the upload folder: %w", err)
	}

	var idb [8]byte
	_, _ = rand.Read(idb[:])
	u := Upload{ID: hex.EncodeToString(idb[:]), FileName: filepath.Base(name), Created: time.Now()}

	part := filepath.Join(s.dir, u.ID+".part")

	f, err := os.Create(part)
	if err != nil {
		return u, err
	}

	lr := &limitedReader{r: r, limit: s.limit}
	_, err = io.Copy(f, lr)

	if cerr := f.Close(); err == nil {
		err = cerr
	}

	if err != nil {
		_ = os.Remove(part)
		return u, err
	}

	u.Size = lr.n

	// Peek inside: compression and format.
	in, err := os.Open(part)
	if err != nil {
		return u, err
	}

	plain, compression, err := Decompress(in)
	if err != nil {
		in.Close()
		_ = os.Remove(part)

		return u, fmt.Errorf("the file looks compressed but could not be opened: %w", err)
	}

	u.Compression = compression
	format, replay := DetectFormatFromReader(plain)
	u.Format = format

	if format == FormatSQLite && compression != CompressionNone {
		unpacked := part + ".sqlite"

		out, err := os.Create(unpacked)
		if err == nil {
			_, err = io.Copy(out, replay)
			if cerr := out.Close(); err == nil {
				err = cerr
			}
		}

		in.Close()
		_ = os.Remove(part)

		if err != nil {
			_ = os.Remove(unpacked)
			return u, fmt.Errorf("unpacking the SQLite file: %w", err)
		}

		part = unpacked
		u.Compression = CompressionNone
	} else {
		in.Close()
	}

	if err := os.Rename(part, s.dataPath(u.ID)); err != nil {
		return u, err
	}

	return u, s.writeMeta(u)
}

func (s uploadStore) writeMeta(u Upload) error {
	b, err := json.Marshal(u)
	if err != nil {
		return err
	}

	return os.WriteFile(s.metaPath(u.ID), b, 0o600)
}

func (s uploadStore) get(id string) (Upload, error) {
	var u Upload

	if !uploadIDRe.MatchString(id) {
		return u, os.ErrNotExist
	}

	b, err := os.ReadFile(s.metaPath(id))
	if err != nil {
		return u, err
	}

	return u, json.Unmarshal(b, &u)
}

func (s uploadStore) remove(id string) {
	if !uploadIDRe.MatchString(id) {
		return
	}

	_ = os.Remove(s.dataPath(id))
	_ = os.Remove(s.metaPath(id))
}

func (s uploadStore) list() []Upload {
	entries, _ := os.ReadDir(s.dir)

	var out []Upload

	for _, e := range entries {
		if id, ok := strings.CutSuffix(e.Name(), ".json"); ok {
			if u, err := s.get(id); err == nil {
				out = append(out, u)
			}
		}
	}

	sort.Slice(out, func(i, j int) bool { return out[i].Created.After(out[j].Created) })

	return out
}

// countingFile counts bytes read, for progress.
type countingFile struct {
	r io.Reader
	n *atomic.Int64
}

func (c countingFile) Read(p []byte) (int, error) {
	n, err := c.r.Read(p)
	c.n.Add(int64(n))

	return n, err
}

// open returns the upload's plain data and a counter of file bytes read.
func (s uploadStore) open(u Upload) (io.ReadCloser, io.Reader, *atomic.Int64, error) {
	f, err := os.Open(s.dataPath(u.ID))
	if err != nil {
		return nil, nil, nil, err
	}

	n := &atomic.Int64{}

	plain, _, err := Decompress(countingFile{r: f, n: n})
	if err != nil {
		f.Close()
		return nil, nil, nil, err
	}

	return f, plain, n, nil
}
