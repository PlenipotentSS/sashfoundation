#!/bin/sh
# Prints the version shown in the footer: major.minor from package.json, then the
# number of changes on this branch (each merge, revert or direct commit adds 1).
# Usage: scripts/version.sh [commit]   (default: HEAD)
set -e
cd "$(dirname "$0")/.."
if [ "$(git rev-parse --is-shallow-repository)" = "true" ]; then
  echo "version.sh needs the full git history (checkout with fetch-depth: 0)" >&2
  exit 1
fi
ref=${1:-HEAD}
base=$(git show "$ref:package.json" | sed -n 's/^  "version": "\([0-9]*\.[0-9]*\)\..*/\1/p')
if [ -z "$base" ]; then
  echo "version.sh found no x.y.z version in package.json at $ref" >&2
  exit 1
fi
echo "$base.$(git rev-list --count --first-parent "$ref")"
