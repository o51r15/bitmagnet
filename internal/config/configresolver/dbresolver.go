package configresolver

import (
	"encoding/json"
	"fmt"
	"strings"

	"github.com/go-playground/validator/v10"
)

// DBPriority puts settings saved from the UI below environment variables (0)
// and above config.yml files (10, 20): env, UI, YAML, default.
const DBPriority = 5

// DBKeyPrefix namespaces config values in the settings table, keeping them
// apart from other rows such as "prowlarr.connection".
const DBKeyPrefix = "config/"

// NewDB builds a resolver from settings-table rows keyed "config/<dotted.path>"
// with JSON values. It reuses the map resolver, so values decode exactly as the
// same values would from config.yml.
func NewDB(rows map[string]json.RawMessage, val *validator.Validate) (Resolver, error) {
	m := map[string]interface{}{}

	for key, raw := range rows {
		path := strings.TrimPrefix(key, DBKeyPrefix)
		if path == key || path == "" {
			continue
		}

		var v interface{}
		if err := json.Unmarshal(raw, &v); err != nil {
			return nil, fmt.Errorf("setting %q stored in the database is not valid JSON: %w", path, err)
		}

		if err := setPath(m, strings.Split(path, "."), v); err != nil {
			return nil, fmt.Errorf("setting %q stored in the database: %w", path, err)
		}
	}

	return NewMap(m, val, WithKey("database"), WithPriority(DBPriority)), nil
}

func setPath(m map[string]interface{}, path []string, v interface{}) error {
	for i, p := range path {
		if i == len(path)-1 {
			if _, exists := m[p]; exists {
				return fmt.Errorf("conflicts with another stored setting")
			}

			m[p] = v

			return nil
		}

		next, ok := m[p]
		if !ok {
			child := map[string]interface{}{}
			m[p] = child
			m = child

			continue
		}

		child, ok := next.(map[string]interface{})
		if !ok {
			return fmt.Errorf("conflicts with another stored setting")
		}

		m = child
	}

	return nil
}
