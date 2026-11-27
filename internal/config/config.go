package config

import (
	"encoding/json"
	"errors"
	"fmt"
	"reflect"
	"sort"
	"strings"

	"github.com/bitmagnet-io/bitmagnet/internal/config/configresolver"
	"github.com/go-playground/validator/v10"
	"github.com/go-viper/mapstructure/v2"
	"github.com/iancoleman/strcase"
	"go.uber.org/fx"
)

type Params struct {
	fx.In
	Specs     []Spec                    `group:"config_specs"`
	Resolvers []configresolver.Resolver `group:"config_resolvers"`
	Validate  *validator.Validate
	// Loader, when provided, reads settings saved from the UI. It receives the
	// resolved postgres config (resolved without the database layer).
	Loader SettingsLoader `optional:"true"`
}

// SettingsLoader returns settings-table rows ("config/<path>" -> JSON).
type SettingsLoader interface {
	Load(postgresConfig interface{}) (map[string]json.RawMessage, error)
}

// bootstrapSpecKey is resolved before the database layer exists.
const bootstrapSpecKey = "postgres"

type Result struct {
	fx.Out
	Resolved ResolvedConfig
}

func sortResolvers(resolvers []configresolver.Resolver) {
	sort.Slice(resolvers, func(i, j int) bool {
		if resolvers[i].Priority() == resolvers[j].Priority() {
			return strings.Compare(resolvers[i].Key(), resolvers[j].Key()) < 0
		}

		return resolvers[i].Priority() < resolvers[j].Priority()
	})
}

// loadDBLayer resolves the postgres spec from the static resolvers and asks
// the loader for the stored settings.
func loadDBLayer(p Params, resolvers []configresolver.Resolver) (map[string]json.RawMessage, error) {
	for _, spec := range p.Specs {
		if spec.Key != bootstrapSpecKey {
			continue
		}

		pg, err := resolveRootNode(resolvers, p.Validate, spec)
		if err != nil {
			return nil, err
		}

		return p.Loader.Load(pg.Value)
	}

	return nil, nil
}

func New(p Params) (r Result, err error) {
	resolvers := append([]configresolver.Resolver(nil), p.Resolvers...)
	sortResolvers(resolvers)

	res := &ResolvedConfig{
		NodeMap: make(map[string]ResolvedNode),
	}

	if p.Loader != nil {
		rows, loadErr := loadDBLayer(p, resolvers)
		if loadErr != nil {
			err = loadErr
			return
		}

		if len(rows) > 0 {
			dbResolver, dbErr := configresolver.NewDB(rows, p.Validate)
			if dbErr != nil {
				err = dbErr
				return
			}

			resolvers = append(resolvers, dbResolver)
			sortResolvers(resolvers)
		}

		res.DBRows = rows
	}

	for _, spec := range p.Specs {
		resolved, resolveErr := resolveRootNode(resolvers, p.Validate, spec)
		if resolveErr != nil {
			if len(res.DBRows) > 0 {
				// Fail rather than silently fall back: a bad stored value could
				// otherwise drop a protection setting such as trim rules.
				resolveErr = fmt.Errorf("config %q (check settings saved from the web UI): %w", spec.Key, resolveErr)
			}
			err = resolveErr
			return
		}

		res.NodeMap[spec.Key] = resolved
	}

	res.UnknownKeys = findUnknownKeys(resolvers, res.NodeMap)

	r.Resolved = *res

	return
}

type Spec struct {
	Key          string
	DefaultValue interface{}
}

type ResolvedConfig struct {
	NodeMap     map[string]ResolvedNode
	UnknownKeys []UnknownKey
	// DBRows are the settings-table rows this process started with.
	DBRows map[string]json.RawMessage
}

func (r ResolvedConfig) Nodes() []ResolvedNode {
	nodes := make([]ResolvedNode, 0, len(r.NodeMap))
	for _, node := range r.NodeMap {
		nodes = append(nodes, node)
	}

	sortNodes(nodes)

	return nodes
}

type ResolvedNode struct {
	Spec
	IsStruct     bool
	ResolverKey  string
	Type         reflect.Type
	ParentPath   []string
	PathString   string
	StructKey    string
	Value        interface{}
	ValueRaw     interface{}
	ValueLabel   string
	DefaultLabel string
	ChildMap     map[string]ResolvedNode
	// Desc is one line of help from the `desc` struct tag. Fields without one
	// are not shown in the UI.
	Desc string
	// Secret values (`secret:"true"`) are never sent to the browser.
	Secret bool
	// UI is the `ui` struct tag: "hidden", "readonly", "custom", "extras" or "".
	UI string
	// Enum lists the allowed values from the `enum` tag (comma separated).
	Enum []string
	// Reload is the `reload` tag: "live" for settings that apply without a
	// restart (their package watches them); "" means restart to apply.
	Reload string
}

// Live reports whether a saved change applies without a restart.
func (r ResolvedNode) Live() bool {
	return r.Reload == "live"
}

// Visible reports whether the settings UI should show this leaf.
func (r ResolvedNode) Visible() bool {
	return r.Desc != "" && r.UI != "hidden"
}

func (r ResolvedNode) Children() []ResolvedNode {
	children := make([]ResolvedNode, 0, len(r.ChildMap))
	for _, child := range r.ChildMap {
		children = append(children, child)
	}

	sortNodes(children)

	return children
}

func sortNodes(nodes []ResolvedNode) {
	sort.Slice(nodes, func(i, j int) bool {
		if nodes[i].IsStruct != nodes[j].IsStruct {
			return !nodes[i].IsStruct
		}

		return strings.Compare(nodes[i].Key, nodes[j].Key) < 0
	})
}

func resolveRootNode(
	resolvers []configresolver.Resolver,
	val *validator.Validate,
	spec Spec,
) (ResolvedNode, error) {
	return resolveStructNode(resolvers, val, []string{}, spec.Key, "", reflect.ValueOf(spec.DefaultValue))
}

func resolveStructNode(
	resolvers []configresolver.Resolver,
	val *validator.Validate,
	parentPath []string,
	key string,
	structKey string,
	value reflect.Value,
) (ResolvedNode, error) {
	if value.Type().Kind() != reflect.Struct {
		return ResolvedNode{}, errors.New("default value must be a struct")
	}

	thisPath := parentPath
	thisPath = append(thisPath, key)
	defaultValue := value.Interface()
	children := make(map[string]ResolvedNode)

	for i := range value.Type().NumField() {
		field := value.Type().Field(i)
		fieldKey := strcase.ToSnake(field.Name)
		fieldValue := value.FieldByName(field.Name)

		switch field.Type.Kind() {
		case reflect.Struct:
			structResolved, err := resolveStructNode(
				resolvers,
				val,
				thisPath,
				fieldKey,
				field.Name,
				fieldValue,
			)
			if err != nil {
				return ResolvedNode{}, err
			}

			children[fieldKey] = structResolved
		default:
			dv := fieldValue.Interface()
			rv := dv

			var rk string

			for _, resolver := range resolvers {
				if resolved, ok, err := resolver.Resolve(append(thisPath, fieldKey), field.Type); err != nil {
					return ResolvedNode{}, err
				} else if ok {
					rv = resolved
					rk = resolver.Key()

					break
				}
			}

			children[fieldKey] = ResolvedNode{
				Spec: Spec{
					Key:          fieldKey,
					DefaultValue: dv,
				},
				ResolverKey:  rk,
				Type:         field.Type,
				ParentPath:   thisPath,
				PathString:   strings.Join(append(thisPath, fieldKey), "."),
				StructKey:    field.Name,
				Value:        rv,
				ValueRaw:     rv,
				ValueLabel:   createValueLabel(rv),
				DefaultLabel: createValueLabel(dv),
				Desc:         field.Tag.Get("desc"),
				Secret:       field.Tag.Get("secret") == "true",
				UI:           field.Tag.Get("ui"),
				Enum:         splitEnum(field.Tag.Get("enum")),
				Reload:       field.Tag.Get("reload"),
			}
		}
	}

	valueMap := make(map[string]interface{}, len(children))
	for _, c := range children {
		valueMap[c.StructKey] = c.ValueRaw
	}

	resolvedValue := reflect.New(value.Type())
	decodeConfig := &mapstructure.DecoderConfig{
		// StringToTimeDurationHookFunc lets mapstructure convert YAML string
		// values like '1h' to time.Duration inside nested struct slices
		// (e.g. prowlarr.IndexerConfig.Interval).
		DecodeHook: mapstructure.StringToTimeDurationHookFunc(),
		Metadata:   nil,
		Result:     resolvedValue.Interface(),
		MatchName: func(mapKey, fieldName string) bool {
			return mapKey == fieldName
		},
	}

	decoder, decoderErr := mapstructure.NewDecoder(decodeConfig)
	if decoderErr != nil {
		return ResolvedNode{}, decoderErr
	}

	if decodeErr := decoder.Decode(valueMap); decodeErr != nil {
		return ResolvedNode{}, decodeErr
	}

	if validateErr := val.Struct(resolvedValue.Interface()); validateErr != nil {
		return ResolvedNode{}, validateErr
	}

	return ResolvedNode{
		Spec: Spec{
			Key:          key,
			DefaultValue: defaultValue,
		},
		ParentPath: parentPath,
		PathString: strings.Join(thisPath, "."),
		StructKey:  structKey,
		IsStruct:   true,
		Type:       value.Type(),
		Value:      reflect.Indirect(resolvedValue).Interface(),
		ValueRaw:   valueMap,
		ChildMap:   children,
	}, nil
}

func splitEnum(tag string) []string {
	if tag == "" {
		return nil
	}

	return strings.Split(tag, ",")
}

func createValueLabel(value interface{}) string {
	var label string

	switch value.(type) {
	case string:
		label = fmt.Sprintf("'%s'", value)
	default:
		label = fmt.Sprintf("%v", value)
	}

	if len(label) > 20 {
		label = label[:20] + "..."
	}

	return label
}
