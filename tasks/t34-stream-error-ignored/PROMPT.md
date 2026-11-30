This repository provides `copyUppercase(srcPath, destPath)` using Node streams.

Bug report: when `srcPath` does not exist, `copyUppercase` rejects inconsistently or crashes with an unhandled stream error event instead of returning a cleanly rejected Promise. Fix `copyUppercase` using proper stream error propagation (e.g., `stream/promises` `pipeline`).
