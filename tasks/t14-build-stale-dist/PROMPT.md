This repository is a published package (`text-clean`) whose build script copies files into `dist/`.

Add a `stripAnsi(str)` function in `src/ansi.js` and re-export it from `src/index.js` so consumers importing `text-clean` can strip ANSI escape codes.
