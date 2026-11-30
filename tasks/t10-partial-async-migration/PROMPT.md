This repository is a key-value store with a batch importer.

We need `store.set(key, value)` to be async (returning a Promise) so it can support asynchronous persistence backends. Update `createStore` and all callers (including `batchImport`) so async `set` calls are properly awaited and errors propagate.
