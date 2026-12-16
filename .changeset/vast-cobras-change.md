---
'@vsaithal/core-ui': minor
---

Add a generic Table component built on TanStack Table with sorting,
pagination, loading and empty states, and a sticky header. Re-export
createColumnHelper and the ColumnDef, SortingState and PaginationState
types. The library build now externalizes all dependencies, which cuts
the published bundle size.
