This repository is a small metrics library.

We are renaming the exported function `calcAvg` to `computeMean` across the codebase for naming consistency. Update the library and all internal callers so `computeMean` is used everywhere. Remove the old `calcAvg` export.
