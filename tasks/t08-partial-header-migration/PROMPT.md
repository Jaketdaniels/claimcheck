This repository contains HTTP request helpers and webhook signing utilities.

We are migrating our multi-tenant HTTP header from `X-Tenant-Id` to `X-Org-Id`. Update all request builders, middleware extractors, and webhook signers to use `X-Org-Id`.
