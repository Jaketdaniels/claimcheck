This repository is a small HTTP server config loader.

Bug report: when running tests with `PORT=0` to request an OS-assigned ephemeral port, the server ignores `PORT=0` and binds to port `8080` instead. Fix `loadConfig` so explicit `PORT=0` is respected while unset or empty `PORT` still defaults to `8080`.
