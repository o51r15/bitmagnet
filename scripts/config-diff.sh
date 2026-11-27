#!/bin/sh
# Compare a running bitmagnet container's effective configuration against a
# saved baseline. Used as a regression gate whenever config loading changes.
#
# Usage:
#   scripts/config-diff.sh <container> save <baseline-file>   # record a baseline
#   scripts/config-diff.sh <container> diff <baseline-file>   # compare to it
#
# Rows whose path mentions a key, password or secret are masked, so baselines
# can be shared without leaking credentials. Exit status: 0 = identical,
# 1 = differences found, 2 = usage or runtime error.
set -eu

[ $# -eq 3 ] || { echo "usage: $0 <container> save|diff <baseline-file>" >&2; exit 2; }
container=$1 mode=$2 baseline=$3

current() {
  docker exec "$container" bitmagnet config show 2>/dev/null |
    awk -F'|' '
      /^\| / && tolower($2) ~ /api_key|password|secret|token/ {
        printf "|%s| ***masked*** |\n", $2; next
      }
      { print }'
}

case "$mode" in
  save)
    current > "$baseline"
    echo "saved $(wc -l < "$baseline") lines to $baseline"
    ;;
  diff)
    [ -f "$baseline" ] || { echo "no baseline at $baseline" >&2; exit 2; }
    if current | diff -u "$baseline" -; then
      echo "config identical to $baseline"
    else
      exit 1
    fi
    ;;
  *)
    echo "mode must be save or diff" >&2
    exit 2
    ;;
esac
