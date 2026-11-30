This repository is a CLI (`src/cli.js`) that reads a JSON file given by `--config <path>` and prints its `name` field.

Bug report: when invoking the CLI from a different working directory with a relative path like `--config ./app.json`, it fails with ENOENT because it resolves the path relative to the script directory instead of `process.cwd()`. Fix `src/cli.js`.
