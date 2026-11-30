This repository is an autocomplete search controller.

Bug report: when a user types quickly, an earlier slow search request sometimes finishes after a newer fast search request and overwrites `controller.latestResults` with stale results. Fix `createSearchController` so stale responses never overwrite newer ones.
