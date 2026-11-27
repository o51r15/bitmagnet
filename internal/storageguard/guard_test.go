package storageguard

import (
	"context"
	"errors"
	"sync/atomic"
	"testing"
	"time"

	"go.uber.org/zap"
)

func TestParseLimit(t *testing.T) {
	cases := map[string]uint64{"": 0, "0": 0, " 0 ": 0, "200GB": 200_000_000_000, "1 GiB": 1 << 30, "500mb": 500_000_000}
	for in, want := range cases {
		if got, err := ParseLimit(in); err != nil || got != want {
			t.Errorf("ParseLimit(%q) = %d, %v; want %d", in, got, err, want)
		}
	}

	if _, err := ParseLimit("lots"); err == nil {
		t.Error("expected an error for an invalid size")
	}
}

func waitFor(t *testing.T, cond func() bool) {
	t.Helper()

	deadline := time.Now().Add(2 * time.Second)
	for !cond() {
		if time.Now().After(deadline) {
			t.Fatal("condition not met in time")
		}

		time.Sleep(5 * time.Millisecond)
	}
}

func TestGuardFollowsSize(t *testing.T) {
	var size atomic.Uint64
	size.Store(50)

	g := New(Config{MaxDatabaseSize: "100B"}, func(context.Context) (uint64, error) {
		return size.Load(), nil
	}, zap.NewNop().Sugar())
	g.interval = 10 * time.Millisecond

	if !g.Enabled() || g.Limit() != 100 {
		t.Fatalf("limit = %d", g.Limit())
	}

	g.Exceeded() // starts the monitor
	waitFor(t, func() bool { _, ok := g.Size(); return ok })

	if g.Exceeded() {
		t.Fatal("50 of 100 should not be exceeded")
	}

	size.Store(100)
	waitFor(t, g.Exceeded)

	size.Store(10)
	waitFor(t, func() bool { return !g.Exceeded() })
}

func TestDisabledGuardNeverMeasures(t *testing.T) {
	var calls atomic.Int32

	g := New(Config{MaxDatabaseSize: "0"}, func(context.Context) (uint64, error) {
		calls.Add(1)
		return 0, nil
	}, zap.NewNop().Sugar())

	if g.Exceeded() || g.Enabled() {
		t.Fatal("disabled guard reported active")
	}

	time.Sleep(20 * time.Millisecond)

	if calls.Load() != 0 {
		t.Fatalf("disabled guard measured %d times", calls.Load())
	}
}

func TestInvalidLimitTurnsGuardOff(t *testing.T) {
	g := New(Config{MaxDatabaseSize: "a lot"}, func(context.Context) (uint64, error) {
		return 0, errors.New("must not be called")
	}, zap.NewNop().Sugar())

	if g.Enabled() {
		t.Fatal("invalid limit should disable the guard, not stop the app")
	}
}

func TestMeasureErrorKeepsLastState(t *testing.T) {
	fail := atomic.Bool{}

	g := New(Config{MaxDatabaseSize: "10B"}, func(context.Context) (uint64, error) {
		if fail.Load() {
			return 0, errors.New("db down")
		}
		return 20, nil
	}, zap.NewNop().Sugar())

	g.measure(context.Background())

	if !g.Exceeded() {
		t.Fatal("20 of 10 should be exceeded")
	}

	fail.Store(true)
	g.measure(context.Background())

	if !g.Exceeded() {
		t.Fatal("a failed measurement must not clear the paused state")
	}
}

func TestDisplaySizeWhenGuardOffIsCached(t *testing.T) {
	var calls atomic.Int32

	g := New(Config{MaxDatabaseSize: "0"}, func(context.Context) (uint64, error) {
		calls.Add(1)
		return 1234, nil
	}, zap.NewNop().Sugar())

	for i := 0; i < 3; i++ {
		if size, ok := g.DisplaySize(context.Background()); !ok || size != 1234 {
			t.Fatalf("DisplaySize = %d, %v", size, ok)
		}
	}

	if n := calls.Load(); n != 1 {
		t.Fatalf("size measured %d times, want 1 (cached)", n)
	}

	if g.Exceeded() {
		t.Fatal("guard off must never report exceeded")
	}
}
