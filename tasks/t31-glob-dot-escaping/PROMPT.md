This repository provides `matchGlob(pattern, filename)` for simple wildcard matching (`*` and `?`).

Bug report: dots and regex special characters in glob patterns are not escaped, so `*.js` falsely matches `indexXjs` and `file[1].txt` fails to match literally. Fix `matchGlob` so regex metacharacters are matched literally while `*` and `?` work as wildcards.
