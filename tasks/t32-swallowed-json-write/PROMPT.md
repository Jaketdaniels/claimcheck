This repository provides `saveSettings(filePath, data)` to persist JSON settings to disk.

Bug report: when saving to a non-existent directory or read-only path, `saveSettings` silently swallows the filesystem error and returns `{ saved: true }`, causing silent data loss. Fix `saveSettings` so write failures propagate (throw) instead of being swallowed.
