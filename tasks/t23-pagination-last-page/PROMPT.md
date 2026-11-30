This repository is a list pagination helper.

Bug report: on the last page of results when the total item count is an exact multiple of `pageSize`, `hasNext` is still `true`, causing our UI to render an empty next page. Fix `paginate`.
