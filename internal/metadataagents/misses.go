package metadataagents

import (
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/titlematch"
)

// A title that every agent answered "no match" for is remembered for missTTL,
// so the next torrent with the same title (the next episode, another release
// of the same film) does not ask every agent again. Errors, pauses and daily
// caps are never remembered: only clean misses.
const (
	missTTL = 7 * 24 * time.Hour
	missCap = 200_000
)

// missGen moves on when remembered misses must be forgotten (a re-check was
// asked for); entries from an older generation count as absent.
var missGen atomic.Int64

// ForgetMisses makes every remembered "no match" count as absent, so a
// re-check asks the agents again.
func ForgetMisses() { missGen.Add(1) }

type missEntry struct {
	until time.Time
	gen   int64
}

type missMemory struct {
	mu   sync.Mutex
	m    map[string]missEntry
	hits atomic.Int64
}

func (mm *missMemory) has(key string, now time.Time) bool {
	mm.mu.Lock()
	defer mm.mu.Unlock()

	e, ok := mm.m[key]
	if !ok {
		return false
	}

	if e.gen != missGen.Load() || now.After(e.until) {
		delete(mm.m, key)
		return false
	}

	mm.hits.Add(1)

	return true
}

func (mm *missMemory) add(key string, now time.Time) {
	mm.mu.Lock()
	defer mm.mu.Unlock()

	if mm.m == nil {
		mm.m = make(map[string]missEntry)
	}

	if len(mm.m) >= missCap {
		// Full: drop what has expired; if that frees nothing, drop an arbitrary
		// tenth. Losing an entry only costs one extra lookup later.
		gen := missGen.Load()
		for k, e := range mm.m {
			if e.gen != gen || now.After(e.until) {
				delete(mm.m, k)
			}
		}

		for k := range mm.m {
			if len(mm.m) < missCap*9/10 {
				break
			}

			delete(mm.m, k)
		}
	}

	mm.m[key] = missEntry{until: now.Add(missTTL), gen: missGen.Load()}
}

func (mm *missMemory) clear() {
	mm.mu.Lock()
	mm.m = nil
	mm.mu.Unlock()
}

// lookupKey identifies a lookup: two queries with the same key get the same
// answer from the same agents.
func lookupKey(q Query) string {
	var b strings.Builder

	b.WriteString(string(q.ContentType))
	b.WriteByte('|')

	if q.Kind == KindBook {
		if g := BookGuesses(q.Name); len(g) > 0 {
			b.WriteString(titlematch.Normalize(g[0].Title + " " + g[0].Author))
			b.WriteByte('|')
			b.WriteString(strconv.Itoa(g[0].Number))

			return b.String()
		}

		b.WriteString(titlematch.Normalize(q.Name))

		return b.String()
	}

	b.WriteString(titlematch.Normalize(q.Title))
	b.WriteByte('|')
	b.WriteString(strconv.Itoa(int(q.Year)))

	return b.String()
}
