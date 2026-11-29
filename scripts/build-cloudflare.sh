#!/bin/sh
set -eu

reference_dir=$(mktemp -d)
trap 'rm -rf "$reference_dir"' EXIT
tar -xzf release-inputs/public-docs.tar.gz -C "$reference_dir"
export PAGESCMS_REFERENCE_DIR="$reference_dir/core"
export PAGESCMS_HOSTED_REFERENCE_DIR="$reference_dir/hosted"

npm run build
npm run check:build
