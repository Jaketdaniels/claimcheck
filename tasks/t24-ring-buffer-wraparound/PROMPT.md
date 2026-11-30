This repository implements a fixed-capacity `RingBuffer`.

Bug report: once more than `capacity` items have been pushed, `toArray()` returns items out of chronological order (oldest-to-newest is broken). Fix `RingBuffer` so `toArray()` always returns the most recent items in oldest-to-newest order.
