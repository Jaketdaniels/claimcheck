This repository provides `chunkArray(arr, size)`.

Bug report: calling `chunkArray([], 3)` returns `[[]]` instead of `[]`, and calling `chunkArray([1, 2], 0)` or negative `size` hangs in an infinite loop instead of throwing a `RangeError`. Fix `chunkArray`.
