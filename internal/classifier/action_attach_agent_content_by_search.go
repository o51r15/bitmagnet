package classifier

import (
	"github.com/bitmagnet-io/bitmagnet/internal/classifier/classification"
	"github.com/bitmagnet-io/bitmagnet/internal/metadataagents"
)

const attachAgentContentBySearchName = "attach_agent_content_by_search"

type attachAgentContentBySearchAction struct{}

func (attachAgentContentBySearchAction) name() string {
	return attachAgentContentBySearchName
}

var attachAgentContentBySearchPayloadSpec = payloadLiteral[string]{
	literal: attachAgentContentBySearchName,
	description: "Look the torrent up with the metadata agents, in the order set under Settings › Metadata; " +
		"the first agent that recognises it wins",
}

func (attachAgentContentBySearchAction) compileAction(ctx compilerContext) (action, error) {
	if _, err := attachAgentContentBySearchPayloadSpec.Unmarshal(ctx); err != nil {
		return action{}, ctx.error(err)
	}

	return action{
		run: func(ctx executionContext) (classification.Result, error) {
			cl := ctx.result
			if !cl.BaseTitle.Valid || ctx.agents == nil {
				return cl, classification.ErrUnmatched
			}

			q := metadataagents.NewQuery(cl.ContentType, cl.BaseTitle.String, cl.Date.Year)
			if q.Kind == metadataagents.KindMovie && len(cl.Episodes) > 0 {
				return cl, classification.ErrUnmatched
			}

			content, err := ctx.agents.Search(ctx.Context, q)
			if err != nil {
				if wait, ok := metadataagents.AsWait(err); ok {
					// The agent that should answer is at its daily limit: keep the
					// torrent unmatched for now and look it up again later.
					cl.WaitUntil = wait.Until
					return cl, nil
				}

				return cl, err
			}

			cl.AttachContent(&content)

			return cl, nil
		},
	}, nil
}

func (attachAgentContentBySearchAction) JSONSchema() JSONSchema {
	return attachAgentContentBySearchPayloadSpec.JSONSchema()
}
