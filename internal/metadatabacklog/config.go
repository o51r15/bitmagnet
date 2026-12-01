package metadatabacklog

import "time"

// Speed presets. "custom" uses BatchSize and Interval.
const (
	SpeedOff    = "off"
	SpeedSlow   = "slow"
	SpeedNormal = "normal"
	SpeedCustom = "custom"
)

// Config controls how fast the backlog is worked through.
type Config struct {
	Speed     string        `yaml:"speed" desc:"How fast torrents waiting for a metadata lookup are processed: slow is about 14,000 a day, normal about 58,000, off stops lookups" enum:"off,slow,normal,custom" reload:"live"`
	Paused    bool          `yaml:"paused" desc:"Pause lookups without changing the speed" reload:"live"`
	BatchSize int           `yaml:"batch_size" desc:"Torrents looked up per round when the speed is custom" ui:"extras" reload:"live"`
	Interval  time.Duration `yaml:"interval" desc:"Time between rounds when the speed is custom" ui:"extras" reload:"live"`
	// Types limits backfill to these content types; empty means every type an
	// agent looks up. Set on the Lookup backlog card.
	Types []string `yaml:"types" desc:"Content types the backlog looks up (empty: all)" ui:"custom" reload:"live"`
}

// Selected returns the types to backfill out of those that can be: the chosen
// ones, or all of them when none are chosen.
func (c Config) Selected(eligible []string) []string {
	if len(c.Types) == 0 {
		return eligible
	}

	ok := map[string]bool{}
	for _, t := range eligible {
		ok[t] = true
	}

	var out []string

	for _, t := range c.Types {
		if ok[t] {
			out = append(out, t)
		}
	}

	return out
}

func NewDefaultConfig() Config {
	return Config{
		Speed:     SpeedSlow,
		BatchSize: 50,
		Interval:  5 * time.Minute,
	}
}

// Rate returns the batch size and interval for the chosen speed, and false
// when lookups are off or paused.
func (c Config) Rate() (int, time.Duration, bool) {
	if c.Paused {
		return 0, 0, false
	}

	switch c.Speed {
	case SpeedOff:
		return 0, 0, false
	case SpeedNormal:
		return 200, 5 * time.Minute, true
	case SpeedCustom:
		size, every := c.BatchSize, c.Interval
		if size < 1 {
			size = 1
		}

		if size > 1000 {
			size = 1000
		}

		if every < 10*time.Second {
			every = 10 * time.Second
		}

		return size, every, true
	default:
		return 50, 5 * time.Minute, true
	}
}

// PerDay is how many torrents the current speed looks up in a day.
func (c Config) PerDay() int {
	size, every, ok := c.Rate()
	if !ok {
		return 0
	}

	return int(float64(size) * float64(24*time.Hour) / float64(every))
}
