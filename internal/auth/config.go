package auth

const (
	MethodPassword = "password"
	MethodNone     = "none"
)

type Config struct {
	// Method "none" turns authentication off completely. It is the escape hatch
	// for a forgotten password (AUTH_METHOD=none), so it is not offered in the UI.
	Method string `enum:"password,none" ui:"hidden" desc:"Authentication method: password, or none to disable login entirely"`
	// LocalNetworkBypass lets loopback and private-range (RFC 1918 / ULA) clients
	// in without credentials. Behind a reverse proxy on the same host every request
	// looks local unless http_server.trusted_proxies is set.
	LocalNetworkBypass bool `desc:"Skip the login for this machine and the local network (private IP ranges). Behind a reverse proxy, also set http_server.trusted_proxies"`
	// RequireTorznabKey makes /torznab require the apikey parameter once a
	// password is set. Existing installs start with it off (migration 00029).
	RequireTorznabKey bool `desc:"Require the API key on Torznab requests from Prowlarr, Sonarr and Radarr once a password is set"`
}

func NewDefaultConfig() Config {
	return Config{
		Method:             MethodPassword,
		LocalNetworkBypass: false,
		RequireTorznabKey:  true,
	}
}
