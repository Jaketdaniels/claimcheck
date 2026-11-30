This repository provides `applyPatch(record, patch)` for REST PATCH updates.

Bug report: clients cannot clear optional fields by setting them to `null`, nor can they update numeric fields to `0` or boolean fields to `false`, because `applyPatch` skips any falsy value. Fix `applyPatch` so only `undefined` values are skipped while `null`, `0`, `false`, and `""` are applied.
