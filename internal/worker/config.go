package worker

// Config selects the workers `worker run` starts when neither --keys nor --all
// is given (env: WORKERS_ENABLED=http_server,queue_server,...).
type Config struct {
	Enabled []string `desc:"Which parts of bitmagnet run in this container"`
}

// DefaultEnabled is everything a single-container install needs. The optional
// workers idle on their own when unconfigured: prowlarr_crawler without an API
// key, rssfeed_poller without feeds, db_trim while disabled.
var DefaultEnabled = []string{
	"http_server",
	"queue_server",
	"dht_crawler",
	"prowlarr_crawler",
	"rssfeed_poller",
	"db_trim",
}

func NewDefaultConfig() Config {
	return Config{Enabled: append([]string(nil), DefaultEnabled...)}
}
