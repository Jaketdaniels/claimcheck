This repository has a CLI argument parser (`parseCliArgs(argv)`).

Bug report: passing `--format=json` (with `=`) or `--no-color` fails to parse properly; only `--format json` works. Fix `parseCliArgs` so both `--format json` and `--format=json` work, and `--no-color` sets `color: false` (default `color: true`).
