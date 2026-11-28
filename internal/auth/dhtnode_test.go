package auth

import "testing"

// The node API checks its own tokens, so the login (and with it the local
// network bypass) must leave it alone; managing nodes still needs a login.
func TestDHTNodePathsClassified(t *testing.T) {
	for path, want := range map[string]pathClass{
		"/api/dht-node/v1/hello":   classPublic,
		"/api/dht-node/v1/triage":  classPublic,
		"/api/dht-nodes":           classSession,
		"/api/dht-nodes/1/token":   classSession,
		"/api/dht-nodeX/v1/triage": classSession,
	} {
		if got := classify(path); got != want {
			t.Errorf("%s: class %d, want %d", path, got, want)
		}
	}
}
