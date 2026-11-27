package queue

import "testing"

func TestEffectiveConcurrency(t *testing.T) {
	cases := []struct{ configured, pool, want int }{
		{1, 4, 1},
		{2, 4, 2},
		{4, 4, 2}, // would starve a 4-connection pool
		{8, 4, 2},
		{4, 12, 4},
		{16, 12, 6},
		{3, 1, 1},
		{0, 10, 1},
	}

	for _, c := range cases {
		if got := EffectiveConcurrency(c.configured, c.pool); got != c.want {
			t.Errorf("EffectiveConcurrency(%d, %d) = %d, want %d", c.configured, c.pool, got, c.want)
		}
	}
}
