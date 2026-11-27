package logging

import (
	"regexp"

	"go.uber.org/zap/zapcore"
)

// secretParam matches query parameters that carry credentials, as found in
// RSS / Torznab feed URLs (and in Go's URL errors, which quote the URL).
var secretParam = regexp.MustCompile(
	`(?i)([?&;](?:apikey|api_key|api-key|passkey|pass_key|token|access_token|auth|key|secret|password|pass|sid)=)[^&\s"'<>]+`)

// urlUserinfo matches credentials embedded in a URL (scheme://user:pass@host).
var urlUserinfo = regexp.MustCompile(`([a-zA-Z][a-zA-Z0-9+.-]*://)[^/@\s"']+@`)

// Redact hides credentials in URLs inside s.
func Redact(s string) string {
	s = secretParam.ReplaceAllString(s, "${1}***")
	return urlUserinfo.ReplaceAllString(s, "${1}***@")
}

// redactCore rewrites messages and string / error fields through Redact
// before they reach the wrapped core.
type redactCore struct {
	zapcore.Core
}

func newRedactCore(c zapcore.Core) zapcore.Core { return redactCore{c} }

func (c redactCore) With(fields []zapcore.Field) zapcore.Core {
	return redactCore{c.Core.With(redactFields(fields))}
}

func (c redactCore) Check(e zapcore.Entry, ce *zapcore.CheckedEntry) *zapcore.CheckedEntry {
	if c.Enabled(e.Level) {
		return ce.AddCore(e, c)
	}

	return ce
}

func (c redactCore) Write(e zapcore.Entry, fields []zapcore.Field) error {
	e.Message = Redact(e.Message)
	return c.Core.Write(e, redactFields(fields))
}

func redactFields(fields []zapcore.Field) []zapcore.Field {
	var out []zapcore.Field

	for i, f := range fields {
		var nf zapcore.Field

		switch f.Type {
		case zapcore.StringType:
			r := Redact(f.String)
			if r == f.String {
				continue
			}

			nf = f
			nf.String = r
		case zapcore.ErrorType:
			err, ok := f.Interface.(error)
			if !ok || err == nil {
				continue
			}

			msg := err.Error()
			r := Redact(msg)

			if r == msg {
				continue
			}

			nf = zapcore.Field{Key: f.Key, Type: zapcore.StringType, String: r}
		case zapcore.StringerType:
			s, ok := f.Interface.(interface{ String() string })
			if !ok {
				continue
			}

			msg := s.String()
			r := Redact(msg)

			if r == msg {
				continue
			}

			nf = zapcore.Field{Key: f.Key, Type: zapcore.StringType, String: r}
		default:
			continue
		}

		if out == nil {
			out = append([]zapcore.Field(nil), fields...)
		}

		out[i] = nf
	}

	if out == nil {
		return fields
	}

	return out
}
