This repository is a feature flag helper reading flags from environment variables.

Bug report: setting `FEATURE_CACHE=false` or `FEATURE_CACHE=0` in production still enables the cache! Fix `isEnabled` so `"false"`, `"0"`, `"no"`, and `""` (case-insensitive) evaluate to `false`, while `"true"`, `"1"`, and `"yes"` evaluate to `true`.
