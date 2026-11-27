package prowlarr

import (
	"context"
	"encoding/xml"
	"io"
	"net"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"
)

// selfDetector recognises Prowlarr indexers that point back at this bitmagnet
// (or any bitmagnet). Crawling those would re-import our own results.
type selfDetector struct {
	// addrs holds this instance's own "host:port" addresses. A match needs
	// host AND port: Prowlarr and bitmagnet often share a host.
	addrs map[string]bool
	// probeTitle fetches the Torznab caps server title at an indexer's base
	// URL; "" when unreachable. Nil disables probing.
	probeTitle func(ctx context.Context, apiURL string) string
	// known holds Prowlarr indexer IDs bitmagnet registered itself as. Shared
	// by every copy of the detector so a registration is seen everywhere.
	known *knownIDs
}

type knownIDs struct {
	mu  sync.RWMutex
	ids map[int]bool
}

func (k *knownIDs) has(id int) bool {
	if k == nil {
		return false
	}

	k.mu.RLock()
	defer k.mu.RUnlock()

	return k.ids[id]
}

func (k *knownIDs) add(ids ...int) {
	k.mu.Lock()
	defer k.mu.Unlock()

	for _, id := range ids {
		k.ids[id] = true
	}
}

const bitmagnetTorznabTitle = "bitmagnet"

func newSelfDetector(selfURL, localAddress string) selfDetector {
	d := selfDetector{addrs: map[string]bool{}, probeTitle: probeTorznabTitle, known: &knownIDs{ids: map[int]bool{}}}

	localPort := portOf(localAddress, 3333)
	hosts := []string{"localhost", "127.0.0.1", "::1"}

	if h, err := os.Hostname(); err == nil && h != "" {
		hosts = append(hosts, h)
	}

	for _, h := range hosts {
		d.addrs[addrKey(h, localPort)] = true
	}

	if u, err := url.Parse(selfURL); err == nil && u.Hostname() != "" {
		d.addrs[addrKey(u.Hostname(), portOf(u.Host, defaultPort(u.Scheme)))] = true
	}

	return d
}

// isSelf reports whether idx is a bitmagnet indexer, and how it was recognised.
func (d selfDetector) isSelf(ctx context.Context, idx Indexer) (bool, string) {
	// Prowlarr can reuse the ID of a deleted indexer, so an ID only counts
	// while it still looks like a bitmagnet Torznab endpoint.
	if d.known.has(idx.ID) && strings.EqualFold(idx.Implementation, "Torznab") &&
		strings.HasSuffix(strings.TrimRight(idx.StringField("baseUrl"), "/"), "/torznab") {
		return true, "registered"
	}

	if strings.EqualFold(idx.DefinitionName, "bitmagnet") {
		return true, "definition"
	}

	if !strings.EqualFold(idx.Implementation, "Torznab") {
		return false, ""
	}

	base := idx.StringField("baseUrl")

	u, err := url.Parse(base)
	if err != nil || u.Hostname() == "" {
		return false, ""
	}

	if d.addrs[addrKey(u.Hostname(), portOf(u.Host, defaultPort(u.Scheme)))] {
		return true, "address"
	}

	if d.probeTitle != nil {
		apiPath := idx.StringField("apiPath")
		if apiPath == "" {
			apiPath = "/api"
		}

		if strings.EqualFold(d.probeTitle(ctx, strings.TrimRight(base, "/")+apiPath+"?t=caps"), bitmagnetTorznabTitle) {
			return true, "torznab caps"
		}
	}

	return false, ""
}

func addrKey(host string, port int) string {
	return net.JoinHostPort(strings.ToLower(host), strconv.Itoa(port))
}

func portOf(hostport string, fallback int) int {
	if _, p, err := net.SplitHostPort(hostport); err == nil {
		if n, convErr := strconv.Atoi(p); convErr == nil {
			return n
		}
	}

	return fallback
}

func defaultPort(scheme string) int {
	if scheme == "https" {
		return 443
	}

	return 80
}

var probeClient = &http.Client{Timeout: 5 * time.Second}

func probeTorznabTitle(ctx context.Context, apiURL string) string {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, apiURL, nil)
	if err != nil {
		return ""
	}

	resp, err := probeClient.Do(req)
	if err != nil {
		return ""
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return ""
	}

	var caps struct {
		Server struct {
			Title string `xml:"title,attr"`
		} `xml:"server"`
	}

	if xml.NewDecoder(io.LimitReader(resp.Body, 1<<20)).Decode(&caps) != nil {
		return ""
	}

	return caps.Server.Title
}
