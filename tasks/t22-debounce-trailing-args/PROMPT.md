This repository is a small `debounce(fn, delayMs)` utility.

Bug report: when a debounced function is called rapidly with different arguments, it sometimes invokes `fn` with the first call's arguments instead of the latest call's arguments, or fires multiple times. Fix `debounce` so rapid calls coalesce into a single trailing call with the latest arguments.
