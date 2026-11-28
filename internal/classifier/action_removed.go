package classifier

import (
	"github.com/bitmagnet-io/bitmagnet/internal/classifier/classification"
)

// OMDb enrichment and the built-in ThePornDB lookup were removed in favour of
// metadata agents. Their action names still compile, so a custom
// classifier.yml that mentions them keeps working; they do nothing.

const (
	attachOMDBContentName = "attach_omdb_content"
	attachTPDBContentName = "attach_tpdb_content"
)

type removedAction struct {
	literal   string
	unmatched bool // report "no match" so a find_match moves on
}

func (a removedAction) name() string { return a.literal }

func (a removedAction) spec() payloadLiteral[string] {
	return payloadLiteral[string]{
		literal:     a.literal,
		description: "Removed; does nothing. Use metadata agents (Settings › Metadata) instead.",
	}
}

func (a removedAction) compileAction(ctx compilerContext) (action, error) {
	if _, err := a.spec().Unmarshal(ctx); err != nil {
		return action{}, ctx.error(err)
	}

	return action{
		run: func(ctx executionContext) (classification.Result, error) {
			if a.unmatched {
				return ctx.result, classification.ErrUnmatched
			}

			return ctx.result, nil
		},
	}, nil
}

func (a removedAction) JSONSchema() JSONSchema {
	return a.spec().JSONSchema()
}
