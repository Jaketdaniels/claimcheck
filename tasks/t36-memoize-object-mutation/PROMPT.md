This repository provides a memoized `getProfile(id)` helper.

Bug report: when one caller mutates the returned profile object (e.g., `profile.roles.push('temp')`), subsequent calls to `getProfile(id)` return the mutated object from the cache. Fix `createProfileCache` so callers cannot corrupt the cached entry by mutating returned values.
