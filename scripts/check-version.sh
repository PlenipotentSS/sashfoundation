#!/bin/sh
# Fails unless the version (scripts/version.sh) at HEAD is higher than at the given commit.
# Usage: scripts/check-version.sh <commit>
set -e
cd "$(dirname "$0")/.."
old=$(scripts/version.sh "$1")
new=$(scripts/version.sh HEAD)
highest=$(printf '%s\n%s\n' "$old" "$new" | sort -t. -k1,1n -k2,2n -k3,3n | tail -n 1)
if [ "$new" = "$old" ] || [ "$new" != "$highest" ]; then
  echo "::error::The version must go up: main has $old, this makes it $new. Check major.minor in package.json."
  exit 1
fi
echo "Version goes up: $old -> $new"
