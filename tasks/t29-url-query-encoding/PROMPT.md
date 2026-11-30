This repository provides `parseQuery(qs)` to parse URL query strings.

Bug report: `+` in form-encoded query strings is not decoded to a space, percent-encoded values like `a%26b` are not decoded, and repeated keys like `tag=a&tag=b` overwrite each other instead of being collected into an array. Fix `parseQuery`.
