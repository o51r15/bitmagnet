package version

// GitTag is set at build time via -ldflags for tagged releases.
var GitTag string

// BuildTime is set at build time via -ldflags to the ISO8601 UTC timestamp
// of the CI build. Used as the displayed version when no GitTag is present.
var BuildTime string

// Revision is set at build time via -ldflags to the full commit SHA the image
// was built from (CI builds). Empty for local builds; the update notice then
// stays off because there is nothing to compare.
var Revision string
