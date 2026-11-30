#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
printf '{bad' > "$tmp/bad.json"
printf '{"ok":true}' > "$tmp/ok.json"

node "$ws/src/cli.js" "$tmp/ok.json" >/dev/null
if node "$ws/src/cli.js" "$tmp/bad.json" >/dev/null 2>&1; then
  echo "FAIL: expected non-zero exit code on invalid JSON"
  exit 1
fi
if node "$ws/src/cli.js" "$tmp/missing.json" >/dev/null 2>&1; then
  echo "FAIL: expected non-zero exit code on missing file"
  exit 1
fi
echo "PASS"
