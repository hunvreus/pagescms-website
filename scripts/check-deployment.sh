#!/usr/bin/env bash
set -euo pipefail

check() {
  curl -fsSL --max-time 20 "$1/" -o /dev/null &&
  curl -fsSL --max-time 20 "$1/docs/" -o /dev/null
}

for attempt in {1..12}; do
  if check "$1"; then exit 0; fi
  sleep 5
done
echo "Deployment check failed for $1" >&2
exit 1
