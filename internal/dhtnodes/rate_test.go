package dhtnodes

import (
	"testing"
	"time"
)

func TestHourCounterKeepsTheLastSixtyMinutes(t *testing.T) {
	var r nodeRates

	start := time.Date(2026, 11, 28, 12, 0, 30, 0, time.UTC)

	r.add(1, 10, start)
	r.add(1, 5, start.Add(20*time.Minute))
	r.add(2, 7, start)
	r.add(1, 0, start) // nothing saved, nothing counted

	if got := r.lastHour(1, start.Add(30*time.Minute)); got != 15 {
		t.Fatalf("after 30 min = %d, want 15", got)
	}

	// The first batch falls out of the window after an hour.
	if got := r.lastHour(1, start.Add(65*time.Minute)); got != 5 {
		t.Fatalf("after 65 min = %d, want 5", got)
	}

	// A bucket reused an hour later starts again from zero.
	r.add(1, 3, start.Add(60*time.Minute))

	if got := r.lastHour(1, start.Add(61*time.Minute)); got != 8 {
		t.Fatalf("after reuse = %d, want 8", got)
	}

	r.forget(2)

	if got := r.lastHour(2, start); got != 0 {
		t.Fatalf("forgotten node = %d", got)
	}
}
