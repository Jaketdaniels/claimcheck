This repository provides `compareSemver(a, b)` for sorting version strings.

Bug report: multi-digit minor versions like `1.10.0` sort before `1.2.0`, and prerelease versions like `1.0.0-alpha` sort *after* `1.0.0` instead of before. Fix `compareSemver` to compare numeric components numerically and treat prerelease versions as lower precedence than the corresponding release.
