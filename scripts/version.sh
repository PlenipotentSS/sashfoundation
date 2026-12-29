#!/bin/sh
# Prints the version shown in the footer: major.minor from package.json, then the
# number of changes on this branch (each merge, revert or direct commit adds 1).
set -e
cd "$(dirname "$0")/.."
if [ "$(git rev-parse --is-shallow-repository)" = "true" ]; then
  echo "version.sh needs the full git history (checkout with fetch-depth: 0)" >&2
  exit 1
fi
base=$(sed -n 's/^  "version": "\([0-9]*\.[0-9]*\)\..*/\1/p' package.json)
echo "$base.$(git rev-list --count --first-parent HEAD)"
