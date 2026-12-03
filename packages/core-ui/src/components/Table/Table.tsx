import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  type PaginationState,
  useReactTable,
  type SortDirection,
  type SortingState,
  getPaginationRowModel,
} from '@tanstack/react-table'
import type { TableProps } from './types'
import {
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRoot,
  TableRow,
} from '@components/primitives/table'
import { cn } from '@utils/cnHelper'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import { useState } from 'react'
import { TablePagination } from './TablePagination'
import { getSortKind } from './getSortKind'
import { SortIcon } from './SortIcon'

const ariaSortValue = {
  asc: 'ascending',
  desc: 'descending',
} as const

export function Table<TData>({
  data,
  columns,
  caption,
  hideCaption = false,
  getRowId,
  initialSorting = [],
  sorting: controlledSorting,
  onSortingChange,
  manualSorting = false,
  enablePagination = false,
  initialPagination = { pageIndex: 0, pageSize: 10 },
  pagination: controlledPagination,
  onPaginationChange,
  manualPagination = false,
  rowCount,
}: TableProps<TData>) {
  const [internalSorting, setInternalSorting] =
    useState<SortingState>(initialSorting)

  const [internalPagination, setInternalPagination] =
    useState<PaginationState>(initialPagination)

  const sorting = controlledSorting ?? internalSorting
  const pagination = controlledPagination ?? internalPagination

  const table = useReactTable({
    data,
    columns,
    getRowId,
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: (updater) => {
      if (controlledSorting === undefined) setInternalSorting(updater)
      onSortingChange?.(
        typeof updater === 'function' ? updater(sorting) : updater,
      )
    },
    getSortedRowModel: getSortedRowModel(),
    manualSorting,
    manualPagination,
    rowCount,
    state: { sorting, pagination },
    onPaginationChange: (updater) => {
      if (controlledPagination === undefined) setInternalPagination(updater)
      onPaginationChange?.(
        typeof updater === 'function' ? updater(pagination) : updater,
      )
    },
    getPaginationRowModel: enablePagination
      ? getPaginationRowModel()
      : undefined,
  })
  const { pageIndex, pageSize } = table.getState().pagination

  return (
    <div className="ds-grid ds-gap-3">
      <TableRoot>
        <TableCaption className={cn(hideCaption && 'ds-sr-only')}>
          {caption}
        </TableCaption>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const canSort = header.column.getCanSort()
                const sorted = header.column.getIsSorted()
                const ariaSort = !canSort
                  ? undefined
                  : sorted
                    ? ariaSortValue[sorted]
                    : 'none'
                const content = header.isPlaceholder
                  ? null
                  : flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )

                const kind = canSort
                  ? getSortKind(
                      table.getCoreRowModel().flatRows,
                      header.column.id,
                    )
                  : 'text'

                console.log('kind', kind)
                return (
                  <TableHead
                    key={header.id}
                    colSpan={header.colSpan}
                    aria-sort={ariaSort}
                  >
                    {canSort && !header.isPlaceholder ? (
                      <button
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                        className="ds-inline-flex ds-items-center ds-gap-1 ds-rounded-sm ds-font-medium hover:ds-text-foreground focus-visible:ds-outline-none focus-visible:ds-ring-1 focus-visible:ds-ring-ring"
                      >
                        {content}
                        <SortIcon sorted={sorted} kind={kind} />
                      </button>
                    ) : (
                      content
                    )}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </TableRoot>
      {enablePagination && (
        <TablePagination
          pageIndex={pageIndex}
          pageSize={pageSize}
          rowCount={table.getRowCount()}
          onPageChange={(index) => table.setPageIndex(index)}
        />
      )}
    </div>
  )
}
