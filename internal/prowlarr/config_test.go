package prowlarr

import (
	"testing"

	"github.com/bitmagnet-io/bitmagnet/internal/model"
)

func TestContentTypeForCategories(t *testing.T) {
	cases := []struct {
		name string
		cats []int
		want model.NullContentType
	}{
		{"movies top level", []int{2000}, valid(model.ContentTypeMovie)},
		{"movies subcategory", []int{2040}, valid(model.ContentTypeMovie)},
		{"tv subcategory", []int{5070}, valid(model.ContentTypeTvShow)},
		{"xxx", []int{6000}, valid(model.ContentTypeXxx)},
		{"audio", []int{3010}, valid(model.ContentTypeMusic)},
		{"books", []int{7020}, valid(model.ContentTypeEbook)},
		{"pc software", []int{4000}, valid(model.ContentTypeSoftware)},
		{"console", []int{1000}, valid(model.ContentTypeSoftware)},
		{"other has no hint", []int{8000}, model.NullContentType{}},
		{"custom indexer category has no hint", []int{100001}, model.NullContentType{}},
		{"empty", nil, model.NullContentType{}},
		{"first match wins", []int{8000, 5040, 2000}, valid(model.ContentTypeTvShow)},
	}

	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			cats := make([]Category, 0, len(tc.cats))
			for _, id := range tc.cats {
				cats = append(cats, Category{ID: id})
			}

			if got := contentTypeForCategories(cats); got != tc.want {
				t.Fatalf("got %+v, want %+v", got, tc.want)
			}
		})
	}
}

func valid(ct model.ContentType) model.NullContentType {
	return model.NullContentType{Valid: true, ContentType: ct}
}
