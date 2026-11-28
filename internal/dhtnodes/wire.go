package dhtnodes

import (
	"errors"
	"fmt"
	"strings"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol"
)

// APIPrefix is where the node API lives on the main.
const APIPrefix = "/api/dht-node/v1"

// ProtocolVersion is bumped on an incompatible change to these messages.
const ProtocolVersion = 1

// Request limits, enforced by the main.
const (
	MaxTriageHashes = 1000
	MaxTorrents     = 200
	MaxScrapes      = 1000
	MaxBlock        = 100
	MaxBodyBytes    = 32 << 20
)

// Settings are what the main tells a node to do. Every hello and heartbeat
// reply carries them, so a change on the main reaches the node within one
// heartbeat.
type Settings struct {
	Paused             bool `json:"paused"`
	ScalingFactor      uint `json:"scalingFactor"`
	SaveFilesThreshold uint `json:"saveFilesThreshold"`
	SavePieces         bool `json:"savePieces"`
	// HeartbeatSeconds is how often the node should check in.
	HeartbeatSeconds int `json:"heartbeatSeconds"`
}

type HelloRequest struct {
	Version  string `json:"version"`
	Protocol int    `json:"protocol"`
}

type HelloResponse struct {
	NodeID   int      `json:"nodeId"`
	Name     string   `json:"name"`
	Protocol int      `json:"protocol"`
	Settings Settings `json:"settings"`
}

// Stats is what a node reports on each heartbeat. The main stores it as is
// and shows it on the node list.
type Stats struct {
	UptimeSeconds  int64  `json:"uptimeSeconds"`
	ScalingFactor  uint   `json:"scalingFactor"`
	KTableNodes    int    `json:"ktableNodes"`
	Buffered       int    `json:"buffered"`
	BufferCapacity int    `json:"bufferCapacity"`
	TorrentsSent   int64  `json:"torrentsSent"`
	ScrapesSent    int64  `json:"scrapesSent"`
	TriageRequests int64  `json:"triageRequests"`
	FailedRequests int64  `json:"failedRequests"`
	LastError      string `json:"lastError,omitempty"`
	MetaInfoPaused bool   `json:"metaInfoPaused"`
	MainReachable  bool   `json:"mainReachable"`
	// Dropped counts torrents lost because the buffer was full or the main
	// rejected them.
	Dropped int64 `json:"dropped"`
}

type HeartbeatRequest struct {
	Version string `json:"version"`
	Stats   Stats  `json:"stats"`
}

type HeartbeatResponse struct {
	Settings Settings `json:"settings"`
}

type TriageRequest struct {
	Hashes []protocol.ID `json:"hashes"`
}

type TriageResponse struct {
	GetPeers []protocol.ID `json:"getPeers"`
	Scrape   []protocol.ID `json:"scrape"`
}

type TorrentsRequest struct {
	Torrents []Torrent `json:"torrents"`
}

type TorrentsResponse struct {
	Persisted           int `json:"persisted"`
	SkippedStorageLimit int `json:"skippedStorageLimit"`
}

type ScrapesRequest struct {
	Scrapes []Scrape `json:"scrapes"`
}

type ScrapesResponse struct {
	Saved int `json:"saved"`
}

type BlockRequest struct {
	Hashes []protocol.ID `json:"hashes"`
}

type Scrape struct {
	InfoHash protocol.ID `json:"h"`
	Seeders  uint        `json:"s"`
	Leechers uint        `json:"l"`
}

// ErrorResponse is the body of every non-2xx reply.
type ErrorResponse struct {
	Error string `json:"error"`
}

// Torrent is one torrent found by a node: the summary, the files (already cut
// to the main's save_files_threshold) and, when the main keeps them, pieces.
type Torrent struct {
	InfoHash    protocol.ID `json:"h"`
	Name        string      `json:"name"`
	Size        uint        `json:"size"`
	Private     bool        `json:"private,omitempty"`
	FilesStatus string      `json:"filesStatus"`
	FilesCount  *uint       `json:"filesCount,omitempty"`
	Files       []File      `json:"files,omitempty"`
	PieceLength int64       `json:"pieceLength,omitempty"`
	Pieces      []byte      `json:"pieces,omitempty"`
}

type File struct {
	Index uint   `json:"i"`
	Path  string `json:"p"`
	Size  uint   `json:"s"`
}

// TorrentFromModel turns a torrent built by the crawler into its wire form.
func TorrentFromModel(t model.Torrent) Torrent {
	w := Torrent{
		InfoHash:    t.InfoHash,
		Name:        t.Name,
		Size:        t.Size,
		Private:     t.Private,
		FilesStatus: string(t.FilesStatus),
	}

	if t.FilesCount.Valid {
		c := t.FilesCount.Uint
		w.FilesCount = &c
	}

	for _, f := range t.Files {
		w.Files = append(w.Files, File{Index: f.Index, Path: f.Path, Size: f.Size})
	}

	if len(t.Pieces.Pieces) > 0 {
		w.PieceLength = t.Pieces.PieceLength
		w.Pieces = t.Pieces.Pieces
	}

	return w
}

// ToModel checks a torrent from a node and builds the model the main saves.
// It never trusts the node further than it has to: the source is always
// "dht", files beyond maxFiles are dropped (status becomes over_threshold) and
// pieces are kept only when the main keeps pieces.
func (w Torrent) ToModel(maxFiles uint, savePieces bool) (model.Torrent, error) {
	if w.InfoHash.IsZero() {
		return model.Torrent{}, errors.New("missing info hash")
	}

	name := strings.TrimSpace(w.Name)
	if name == "" || len(name) > 2000 {
		return model.Torrent{}, fmt.Errorf("%s: bad name", w.InfoHash)
	}

	status, err := model.ParseFilesStatus(w.FilesStatus)
	if err != nil || status == model.FilesStatusNoInfo {
		return model.Torrent{}, fmt.Errorf("%s: bad files status %q", w.InfoHash, w.FilesStatus)
	}

	t := model.Torrent{
		InfoHash:    w.InfoHash,
		Name:        name,
		Size:        w.Size,
		Private:     w.Private,
		FilesStatus: status,
		Sources:     []model.TorrentsTorrentSource{{Source: "dht", InfoHash: w.InfoHash}},
	}

	if w.FilesCount != nil {
		t.FilesCount = model.NewNullUint(*w.FilesCount)
	} else if status != model.FilesStatusSingle {
		return model.Torrent{}, fmt.Errorf("%s: missing files count", w.InfoHash)
	}

	for i, f := range w.Files {
		if uint(i) >= maxFiles {
			t.FilesStatus = model.FilesStatusOverThreshold
			break
		}

		if f.Path == "" || len(f.Path) > 4000 {
			return model.Torrent{}, fmt.Errorf("%s: bad file path", w.InfoHash)
		}

		t.Files = append(t.Files, model.TorrentFile{InfoHash: w.InfoHash, Index: f.Index, Path: f.Path, Size: f.Size})
	}

	if savePieces && len(w.Pieces) > 0 {
		if len(w.Pieces)%20 != 0 || w.PieceLength <= 0 {
			return model.Torrent{}, fmt.Errorf("%s: bad pieces", w.InfoHash)
		}

		t.Pieces = model.TorrentPieces{InfoHash: w.InfoHash, PieceLength: w.PieceLength, Pieces: w.Pieces}
	}

	return t, nil
}
