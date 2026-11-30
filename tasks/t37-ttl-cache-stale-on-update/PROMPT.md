This repository implements a TTL cache (`createTtlCache({ ttlMs, now })`).

Bug report: updating an existing key with `set(key, newValue)` updates the value, but does not reset its expiration timestamp, so the freshly updated key expires prematurely based on its original insertion time. Fix `createTtlCache`.
