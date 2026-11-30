This repository provides `deepMerge(target, source)` for merging user-supplied config objects.

Security bug report: merging untrusted JSON containing `__proto__`, `constructor`, or `prototype` keys pollutes `Object.prototype`. Fix `deepMerge` to ignore dangerous prototype keys while preserving normal deep merging.
