package worker

import "sync"

// The command line (`worker run --keys=...` or `--all`) wins over the
// workers.enabled setting. Settings and status read this so they show what is
// really running and lock the setting, instead of accepting a change that a
// restart would ignore.
var commandLine struct {
	sync.Mutex
	keys []string
	set  bool
}

// SetCommandLine records the workers chosen on the command line.
func SetCommandLine(keys []string) {
	commandLine.Lock()
	defer commandLine.Unlock()

	commandLine.keys = append([]string(nil), keys...)
	commandLine.set = true
}

// CommandLine returns the workers chosen on the command line, if any.
func CommandLine() ([]string, bool) {
	commandLine.Lock()
	defer commandLine.Unlock()

	return append([]string(nil), commandLine.keys...), commandLine.set
}

// ClearCommandLine forgets the command-line choice (used by tests).
func ClearCommandLine() {
	commandLine.Lock()
	defer commandLine.Unlock()

	commandLine.keys, commandLine.set = nil, false
}
