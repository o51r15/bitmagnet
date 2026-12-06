package nodeapp

import (
	"os"
	"path/filepath"
	"testing"
	"time"

	"go.uber.org/fx"
)

func writePort(t *testing.T, path, content string) {
	t.Helper()

	if err := os.WriteFile(path, []byte(content), 0o600); err != nil {
		t.Fatal(err)
	}
}

func TestReadPort(t *testing.T) {
	path := filepath.Join(t.TempDir(), "forwarded_port")

	if _, ok := readPort(path); ok {
		t.Error("a missing file is not a port")
	}

	for content, want := range map[string]uint16{"42704": 42704, "42704\n": 42704, " 39439 ": 39439} {
		writePort(t, path, content)

		if got, ok := readPort(path); !ok || got != want {
			t.Errorf("%q: %d %v", content, got, ok)
		}
	}

	// Gluetun empties the file while it renews the forwarding.
	for _, content := range []string{"", "\n", "abc", "0", "70000", "-5"} {
		writePort(t, path, content)

		if got, ok := readPort(path); ok {
			t.Errorf("%q read as port %d", content, got)
		}
	}
}

func TestPortChanged(t *testing.T) {
	path := filepath.Join(t.TempDir(), "forwarded_port")

	writePort(t, path, "42704")

	if _, changed := portChanged(path, 42704); changed {
		t.Error("same port is no change")
	}

	writePort(t, path, "")

	if _, changed := portChanged(path, 42704); changed {
		t.Error("an emptied file (renewal) is no change")
	}

	writePort(t, path, "51000")

	if p, changed := portChanged(path, 42704); !changed || p != 51000 {
		t.Errorf("new port: %d %v", p, changed)
	}
}

func TestWaitForPort(t *testing.T) {
	path := filepath.Join(t.TempDir(), "forwarded_port")

	if _, ok := waitForPort(path, 50*time.Millisecond, 10*time.Millisecond); ok {
		t.Error("no file must time out")
	}

	go func() {
		time.Sleep(30 * time.Millisecond)
		writePort(t, path, "42704")
	}()

	if p, ok := waitForPort(path, 2*time.Second, 10*time.Millisecond); !ok || p != 42704 {
		t.Errorf("waited port: %d %v", p, ok)
	}
}

// The forwarded port reaches the DHT server's settings.
func TestForwardedPortIsUsed(t *testing.T) {
	env := Env{MainURL: "http://127.0.0.1:1", Token: "bmn_test", Buffer: 10, PortFile: "x", Port: 42704}

	if err := fx.ValidateApp(options(env), fx.NopLogger); err != nil {
		t.Fatal(err)
	}
}
