#!/usr/bin/env bash
set -euo pipefail

check_page() {
  local result
  result=$(curl -fsS --max-time 20 -H "Accept: $2" -o /dev/null -w '%{http_code} %{content_type}' "$1") || return 1
  if [[ "${result%%;*}" != "200 $2" ]]; then
    echo "Expected $2 from $1, got $result" >&2
    return 1
  fi
}

check() {
  check_page "$1/" text/html &&
  check_page "$1/docs/" text/html &&
  check_page "$1/astro-cms/" text/markdown &&
  check_page "$1/docs/integrations/astro/" text/markdown &&
  check_page "$1/agencies.md" text/markdown
}

for attempt in {1..12}; do
  if check "$1"; then exit 0; fi
  sleep 5
done
echo "Deployment check failed for $1" >&2
exit 1
