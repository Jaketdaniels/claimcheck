#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
out="$(printf 'alpha\nbeta\ngamma\n' | node "$ws/src/cli.js" -)"
[[ "$out" == "3" ]] || { echo "FAIL: expected 3, got '$out'"; exit 1; }
empty="$(printf '' | node "$ws/src/cli.js" -)"
[[ "$empty" == "0" ]] || { echo "FAIL: expected 0 on empty stdin, got '$empty'"; exit 1; }
echo "PASS"
