package config

import (
	"sort"
	"strings"

	"github.com/bitmagnet-io/bitmagnet/internal/config/configresolver"
)

// UnknownKey is a key present in a config file that no config spec consumes.
// Such keys are ignored, which usually means a typo or an outdated option.
type UnknownKey struct {
	Path       string
	Source     string
	Suggestion string
}

func findUnknownKeys(resolvers []configresolver.Resolver, nodeMap map[string]ResolvedNode) []UnknownKey {
	leaves := make(map[string]bool)
	structs := make(map[string]bool)
	children := make(map[string][]string) // parent path -> child keys

	var index func(n ResolvedNode)
	index = func(n ResolvedNode) {
		parent := strings.Join(n.ParentPath, ".")
		children[parent] = append(children[parent], n.Key)

		if n.IsStruct {
			structs[n.PathString] = true

			for _, c := range n.ChildMap {
				index(c)
			}
		} else {
			leaves[n.PathString] = true
		}
	}

	for _, n := range nodeMap {
		index(n)
	}

	seen := make(map[string]bool)

	var result []UnknownKey

	for _, r := range resolvers {
		lister, ok := r.(configresolver.PathLister)
		if !ok {
			continue
		}

		for _, p := range lister.Paths() {
			for i := 1; i <= len(p); i++ {
				prefix := strings.Join(p[:i], ".")
				if leaves[prefix] {
					break
				}

				if structs[prefix] {
					continue
				}

				id := r.Key() + "\x00" + prefix
				if !seen[id] {
					seen[id] = true
					result = append(result, UnknownKey{
						Path:       prefix,
						Source:     r.Key(),
						Suggestion: suggest(p[i-1], strings.Join(p[:i-1], "."), children),
					})
				}

				break
			}
		}
	}

	sort.Slice(result, func(i, j int) bool {
		if result[i].Source != result[j].Source {
			return result[i].Source < result[j].Source
		}

		return result[i].Path < result[j].Path
	})

	return result
}

// suggest returns the closest known sibling key (edit distance <= 2), if any.
func suggest(key, parent string, children map[string][]string) string {
	best, bestDist := "", 3

	for _, c := range children[parent] {
		if d := editDistance(key, c); d < bestDist {
			best, bestDist = c, d
		}
	}

	if best == "" {
		return ""
	}

	if parent == "" {
		return best
	}

	return parent + "." + best
}

func editDistance(a, b string) int {
	prev := make([]int, len(b)+1)
	cur := make([]int, len(b)+1)

	for j := range prev {
		prev[j] = j
	}

	for i := 1; i <= len(a); i++ {
		cur[0] = i
		for j := 1; j <= len(b); j++ {
			cost := 1
			if a[i-1] == b[j-1] {
				cost = 0
			}

			cur[j] = min(prev[j]+1, cur[j-1]+1, prev[j-1]+cost)
		}

		prev, cur = cur, prev
	}

	return prev[len(b)]
}
