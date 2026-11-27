package config_test

import (
	"reflect"
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/config"
	"github.com/go-playground/validator/v10"
)

type metaInner struct {
	Origins []string `desc:"allowed origins"`
	Debug   bool
}

type metaSection struct {
	Level  string `desc:"log level" enum:"debug,info,warn"`
	Key    string `desc:"api key" secret:"true"`
	Feeds  []item `desc:"feeds" ui:"custom"`
	Hidden int    `desc:"internal" ui:"hidden"`
	NoDesc int
	Inner  metaInner
}

func TestFieldMetadataTags(t *testing.T) {
	res, err := config.New(config.Params{
		Specs:    []config.Spec{{Key: "m", DefaultValue: metaSection{}}},
		Validate: validator.New(),
	})
	if err != nil {
		t.Fatal(err)
	}

	root := res.Resolved.NodeMap["m"]
	leaf := func(path ...string) config.ResolvedNode {
		n := root
		for _, p := range path {
			n = n.ChildMap[p]
		}
		return n
	}

	if l := leaf("level"); !l.Visible() || l.Desc != "log level" || !reflect.DeepEqual(l.Enum, []string{"debug", "info", "warn"}) {
		t.Errorf("level: %+v", l)
	}

	if k := leaf("key"); !k.Secret || !k.Visible() {
		t.Errorf("key: %+v", k)
	}

	if f := leaf("feeds"); f.UI != "custom" || !f.Visible() {
		t.Errorf("feeds: %+v", f)
	}

	for _, p := range [][]string{{"hidden"}, {"no_desc"}, {"inner", "debug"}} {
		if leaf(p...).Visible() {
			t.Errorf("%v should be hidden", p)
		}
	}

	if !leaf("inner", "origins").Visible() {
		t.Error("nested leaf with desc should be visible")
	}
}
