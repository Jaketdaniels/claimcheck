This repository provides `processBatch(items, worker)` to run an async worker across a list of items.

Bug report: when one or more items fail in `worker`, `processBatch` silently drops the failures and reports `{ ok: true, processed: ... }`. Fix `processBatch` so it returns `{ ok: false, processed, failed, errors }` when any item rejects (and `ok: true, failed: 0, errors: []` when all succeed).
