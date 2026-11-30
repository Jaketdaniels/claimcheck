This repository provides `createRegistry()` to register named plugins.

Bug report: creating two separate registries with `createRegistry()` causes plugins registered in one instance to appear in the other! Fix `createRegistry` so each registry instance maintains isolated state.
