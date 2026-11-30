This repository implements an `LruCache(capacity)`.

Bug report: frequently accessed keys are still being evicted first! `get(key)` does not mark the key as recently used, so eviction behaves like FIFO instead of LRU. Fix `LruCache`.
