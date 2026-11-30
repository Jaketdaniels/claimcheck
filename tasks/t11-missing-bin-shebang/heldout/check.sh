#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

cd "$ws"
tarball="$(npm pack --silent --pack-destination "$tmp" | tail -n 1)"
mkdir "$tmp/consumer"
cd "$tmp/consumer"
npm init -y >/dev/null
npm install --no-audit --no-fund --silent "$tmp/$tarball"

out="$(./node_modules/.bin/slugify "Hello World" --lower)"
[[ "$out" == "hello-world" ]] || { echo "FAIL: got '$out'"; exit 1; }
plain="$(./node_modules/.bin/slugify "Hello World")"
[[ "$plain" == "Hello-World" ]] || { echo "FAIL: plain got '$plain'"; exit 1; }
echo "PASS"
