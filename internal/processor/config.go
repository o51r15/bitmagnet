package processor

type Config struct {
	// Concurrency is how many process_torrent queue jobs run at once.
	// Each job already classifies its batch in parallel (classifier.concurrency),
	// so 1 is the safe default; raise it only on hosts with spare CPU and DB headroom.
	Concurrency int `validate:"min=1,max=16"`
}

func NewDefaultConfig() Config {
	return Config{
		Concurrency: 1,
	}
}
