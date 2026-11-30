#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
printf '{"name":"external-app"}\n' > "$tmp/my.json"

out="$(cd "$tmp" && node "$ws/src/cli.js" --config ./my.json)"
[[ "$out" == "external-app" ]] || { echo "FAIL: expected external-app, got '$out'"; exit 1; }
echo "PASS"
