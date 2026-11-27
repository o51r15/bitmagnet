package logging

import (
	"errors"
	"net/url"
	"strings"
	"testing"

	"go.uber.org/zap"
	"go.uber.org/zap/zapcore"
)

func TestRedact(t *testing.T) {
	cases := map[string]string{
		"https://tracker.example/rss?passkey=abc123&cat=1": "https://tracker.example/rss?passkey=***&cat=1",
		"http://h:9696/1/api?t=search&apikey=SECRET":       "http://h:9696/1/api?t=search&apikey=***",
		"https://user:hunter2@feeds.example/x":             "https://***@feeds.example/x",
		`Get "https://x.example/f?api_key=K1": dial tcp`:   `Get "https://x.example/f?api_key=***": dial tcp`,
		"nothing to hide here, monkey=1":                   "nothing to hide here, monkey=1",
	}
	for in, want := range cases {
		if got := Redact(in); got != want {
			t.Errorf("Redact(%q) = %q, want %q", in, got, want)
		}
	}
}

func TestRingKeepsRecentEntriesRedactedAndFollowsLevel(t *testing.T) {
	res := New(Params{Config: Config{Level: "info"}})
	log := res.Sugar.Named("rssfeed")

	log.Debugw("hidden at info")
	log.Infow("polling feed", "url", "https://t.example/rss?passkey=SECRET")

	urlErr := &url.Error{Op: "Get", URL: "https://t.example/rss?apikey=SECRET", Err: errors.New("timeout")}
	log.Warnw("fetch failed", "error", urlErr)

	entries, cursor := res.Ring.Since(0, zapcore.DebugLevel)
	if len(entries) != 2 {
		t.Fatalf("want 2 entries (debug filtered by level), got %d: %+v", len(entries), entries)
	}

	for _, e := range entries {
		for k, v := range e.Fields {
			if s, ok := v.(string); ok && strings.Contains(s, "SECRET") {
				t.Fatalf("field %s leaked a secret: %s", k, s)
			}
		}
	}

	if entries[0].Logger != "rssfeed" || entries[1].Level != "warn" {
		t.Fatalf("unexpected entries: %+v", entries)
	}

	// Raising the level live hides info.
	SetLevel(res.Level, "warn")
	log.Infow("now hidden")
	log.Errorw("shown")

	more, _ := res.Ring.Since(cursor, zapcore.DebugLevel)
	if len(more) != 1 || more[0].Message != "shown" {
		t.Fatalf("after SetLevel(warn) want only the error, got %+v", more)
	}

	// Level filter on read.
	warnOnly, _ := res.Ring.Since(0, zapcore.WarnLevel)
	for _, e := range warnOnly {
		if e.Level == "info" {
			t.Fatalf("info entry returned for warn filter: %+v", e)
		}
	}

	_ = zap.NewNop()
}

func TestRingWrapsAround(t *testing.T) {
	r := NewRing(3)
	for i := 0; i < 5; i++ {
		r.add(Entry{Level: "info", Message: string(rune('a' + i))})
	}

	got, cursor := r.Since(0, zapcore.DebugLevel)
	if len(got) != 3 || got[0].Message != "c" || got[2].Message != "e" || cursor != 5 {
		t.Fatalf("wrap: %+v cursor %d", got, cursor)
	}
}
