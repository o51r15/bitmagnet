package dhtcrawlerhealthcheck

import (
	"context"
	"testing"
	"time"

	"github.com/bitmagnet-io/bitmagnet/internal/concurrency"
	"github.com/bitmagnet-io/bitmagnet/internal/dhtnodes"
	"github.com/bitmagnet-io/bitmagnet/internal/protocol/dht/server"
)

func check(local bool, lr server.LastResponses, nodes NodeSummary) (active bool, err error) {
	a := &concurrency.AtomicValue[bool]{}
	a.Set(local)

	l := &concurrency.AtomicValue[server.LastResponses]{}
	l.Set(lr)

	c := NewCheck(a, l, nodes)

	return c.IsActive(), c.Check(context.Background())
}

func summary(s dhtnodes.Summary) NodeSummary {
	return func(context.Context) (dhtnodes.Summary, error) { return s, nil }
}

func TestDHTCheck(t *testing.T) {
	now := time.Now()
	healthy := server.LastResponses{StartTime: now.Add(-time.Hour), LastSuccess: now}
	silent := server.LastResponses{StartTime: now.Add(-time.Hour)}

	for name, c := range map[string]struct {
		local      bool
		lr         server.LastResponses
		nodes      NodeSummary
		wantActive bool
		wantErr    bool
	}{
		"nothing crawls":            {false, server.LastResponses{}, nil, false, false},
		"local healthy":             {true, healthy, nil, true, false},
		"local silent":              {true, silent, nil, true, true},
		"only paused nodes":         {false, server.LastResponses{}, summary(dhtnodes.Summary{Total: 2}), false, false},
		"node online":               {false, server.LastResponses{}, summary(dhtnodes.Summary{Total: 2, Active: 2, Online: 1}), true, false},
		"all nodes offline":         {false, server.LastResponses{}, summary(dhtnodes.Summary{Total: 1, Active: 1}), true, true},
		"local fine, nodes offline": {true, healthy, summary(dhtnodes.Summary{Active: 1}), true, true},
	} {
		active, err := check(c.local, c.lr, c.nodes)
		if active != c.wantActive || (err != nil) != c.wantErr {
			t.Errorf("%s: active=%v err=%v", name, active, err)
		}
	}
}
