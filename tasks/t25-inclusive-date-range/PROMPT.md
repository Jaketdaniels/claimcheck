This repository is a date filtering utility.

Bug report: `filterByDateRange(events, startIso, endIso)` is supposed to be inclusive of both `startIso` and `endIso`, but events landing exactly on `endIso` are being dropped. Fix `filterByDateRange`.
