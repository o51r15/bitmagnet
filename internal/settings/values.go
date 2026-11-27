package settings

import (
	"reflect"
	"time"

	"github.com/iancoleman/strcase"
)

var durationType = reflect.TypeOf(time.Duration(0))

// toJSONValue converts a resolved config value into the shape config.yml uses:
// durations as strings ("30m"), structs as maps with snake_case keys. The same
// shape is stored in the settings table, so stored values decode exactly like
// YAML ones.
func toJSONValue(v interface{}) interface{} {
	if v == nil {
		return nil
	}

	return convert(reflect.ValueOf(v))
}

func convert(v reflect.Value) interface{} {
	if !v.IsValid() {
		return nil
	}

	if v.Type() == durationType {
		return time.Duration(v.Int()).String()
	}

	switch v.Kind() {
	case reflect.Ptr, reflect.Interface:
		if v.IsNil() {
			return nil
		}

		return convert(v.Elem())
	case reflect.Struct:
		out := make(map[string]interface{}, v.NumField())

		for i := range v.NumField() {
			f := v.Type().Field(i)
			if f.IsExported() {
				out[strcase.ToSnake(f.Name)] = convert(v.Field(i))
			}
		}

		return out
	case reflect.Slice, reflect.Array:
		if v.Kind() == reflect.Slice && v.IsNil() {
			return []interface{}{}
		}

		out := make([]interface{}, v.Len())
		for i := range v.Len() {
			out[i] = convert(v.Index(i))
		}

		return out
	case reflect.Map:
		out := make(map[string]interface{}, v.Len())
		for _, k := range v.MapKeys() {
			out[k.String()] = convert(v.MapIndex(k))
		}

		return out
	default:
		return v.Interface()
	}
}

// fieldType names the editor the UI should use for a leaf.
func fieldType(t reflect.Type, enum []string, ui string) string {
	switch {
	case ui == "custom":
		return "custom"
	case len(enum) > 0:
		return "enum"
	case t == durationType:
		return "duration"
	}

	switch t.Kind() {
	case reflect.Bool:
		return "bool"
	case reflect.Int, reflect.Int8, reflect.Int16, reflect.Int32, reflect.Int64:
		return "int"
	case reflect.Uint, reflect.Uint8, reflect.Uint16, reflect.Uint32, reflect.Uint64:
		return "uint"
	case reflect.String:
		return "string"
	case reflect.Slice:
		if t.Elem().Kind() == reflect.String {
			return "[]string"
		}
	}

	return "custom"
}
