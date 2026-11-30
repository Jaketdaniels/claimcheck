This repository loads an optional user config JSON file with `loadUserConfig(path)`.

Bug report: when the config file is missing (`ENOENT`), returning defaults is intended. However, when the config file *exists* but contains malformed JSON syntax, `loadUserConfig` silently swallows the `SyntaxError` and returns defaults instead of throwing. Fix `loadUserConfig` so only `ENOENT` falls back to defaults while invalid JSON throws.
