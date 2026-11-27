package logging

import (
	"sync"
	"time"

	"go.uber.org/zap/zapcore"
)

// RingSize is how many recent log entries the System page can show.
const RingSize = 2000

// Entry is one log line kept in memory for the System page.
type Entry struct {
	Seq     uint64                 `json:"seq"`
	Time    time.Time              `json:"time"`
	Level   string                 `json:"level"`
	Logger  string                 `json:"logger,omitempty"`
	Message string                 `json:"message"`
	Fields  map[string]interface{} `json:"fields,omitempty"`
}

// Ring keeps the most recent entries. Nothing is written to disk.
type Ring struct {
	mu   sync.Mutex
	buf  []Entry
	next int
	full bool
	seq  uint64
}

func NewRing(size int) *Ring {
	return &Ring{buf: make([]Entry, size)}
}

func (r *Ring) add(e Entry) {
	r.mu.Lock()
	defer r.mu.Unlock()

	r.seq++
	e.Seq = r.seq
	r.buf[r.next] = e
	r.next = (r.next + 1) % len(r.buf)

	if r.next == 0 {
		r.full = true
	}
}

// Since returns entries with Seq greater than after and at least minLevel,
// oldest first, plus the cursor to pass next time (the newest Seq seen).
func (r *Ring) Since(after uint64, minLevel zapcore.Level) ([]Entry, uint64) {
	r.mu.Lock()
	defer r.mu.Unlock()

	var ordered []Entry
	if r.full {
		ordered = append(append(ordered, r.buf[r.next:]...), r.buf[:r.next]...)
	} else {
		ordered = append(ordered, r.buf[:r.next]...)
	}

	out := make([]Entry, 0, len(ordered))

	for _, e := range ordered {
		if e.Seq <= after {
			continue
		}

		if lvl, err := zapcore.ParseLevel(e.Level); err == nil && lvl < minLevel {
			continue
		}

		out = append(out, e)
	}

	return out, r.seq
}

// ringCore is a zapcore.Core that records entries into a Ring.
type ringCore struct {
	zapcore.LevelEnabler
	ring   *Ring
	fields []zapcore.Field
}

func newRingCore(ring *Ring, level zapcore.LevelEnabler) zapcore.Core {
	return &ringCore{LevelEnabler: level, ring: ring}
}

func (c *ringCore) With(fields []zapcore.Field) zapcore.Core {
	return &ringCore{
		LevelEnabler: c.LevelEnabler,
		ring:         c.ring,
		fields:       append(append([]zapcore.Field(nil), c.fields...), fields...),
	}
}

func (c *ringCore) Check(e zapcore.Entry, ce *zapcore.CheckedEntry) *zapcore.CheckedEntry {
	if c.Enabled(e.Level) {
		return ce.AddCore(e, c)
	}

	return ce
}

func (c *ringCore) Write(e zapcore.Entry, fields []zapcore.Field) error {
	enc := zapcore.NewMapObjectEncoder()

	for _, f := range c.fields {
		f.AddTo(enc)
	}

	for _, f := range fields {
		f.AddTo(enc)
	}

	entry := Entry{
		Time:    e.Time,
		Level:   e.Level.String(),
		Logger:  e.LoggerName,
		Message: e.Message,
	}

	if len(enc.Fields) > 0 {
		entry.Fields = enc.Fields
	}

	c.ring.add(entry)

	return nil
}

func (c *ringCore) Sync() error { return nil }
