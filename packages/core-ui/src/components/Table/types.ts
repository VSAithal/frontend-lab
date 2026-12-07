import type { ReactNode } from 'react'
import type {
  ColumnDef,
  PaginationState,
  SortingState,
} from '@tanstack/react-table'

export type TableProps<TData> = {
  /**
   * Rows to display. Keep the reference stable between renders (state, a
   * query result or a module constant). Never pass `data ?? []` inline.
   */
  data: TData[]
  /**
   * Column definitions, usually built with `createColumnHelper`. Define them
   * outside the component or wrap them in `useMemo`.
   */

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ColumnDef<TData, any>[]
  /**
   * Accessible name of the table. Always required.
   */
  caption: string
  /**
   * Hides the caption visually but keeps it for screen readers.
   * @default false
   */
  hideCaption?: boolean
  /**
   * Returns a stable unique id for a row. Defaults to the row index.
   */
  getRowId?: (row: TData) => string
  /**
   * Sort applied on first render when the table manages its own sort state.
   */
  initialSorting?: SortingState
  /**
   * Controlled sort state. When set, also pass `onSortingChange`,
   * otherwise header clicks will have no effect.
   */
  sorting?: SortingState
  /**
   * Called with the new sort whenever the user changes it, in both modes.
   * In controlled mode (`sorting` set), you must update your state here,
   * otherwise header clicks will have no visible effect.
   */
  onSortingChange?: (sorting: SortingState) => void
  /**
   * Set to true when rows arrive already sorted (for example by a server),
   * so the table does not sort them again.
   * @default false
   */
  manualSorting?: boolean

  /**
   * Shows pagination controls and splits rows into pages.
   * @default false
   */
  enablePagination?: boolean
  /**
   * Page applied on first render when the table manages its own pagination.
   * `pageIndex` starts at 0.
   * @default { pageIndex: 0, pageSize: 10 }
   */
  initialPagination?: PaginationState
  /**
   * Controlled pagination state. When set, also pass `onPaginationChange`,
   * otherwise the page buttons will have no effect.
   */
  pagination?: PaginationState
  /**
   * Called with the new pagination whenever the user changes the page, in
   * both modes. In controlled mode (`pagination` set), you must update your
   * state here, otherwise the page buttons will have no visible effect.
   */
  onPaginationChange?: (pagination: PaginationState) => void
  /**
   * Set to true when `data` already contains only the current page (for
   * example from a server). Requires `rowCount`. When the sort changes,
   * reset `pageIndex` to 0 yourself.
   * @default false
   */
  manualPagination?: boolean
  /**
   * Total number of rows across all pages. Required with `manualPagination`.
   */
  rowCount?: number
  /**
   * Shows skeleton rows instead of data and sets `aria-busy`. Hides the
   * pagination bar, so use it for the first load only.
   * @default false
   */
  isLoading?: boolean
  /**
   * Number of skeleton rows while loading. Defaults to the page size
   * (at most 10) when pagination is on, otherwise 5.
   */
  loadingRowCount?: number
  /**
   * Content shown when there are no rows.
   * @default 'No data available'
   */
  emptyMessage?: ReactNode
  /**
   * Keeps the header visible while the rows scroll. Needs `maxHeight`,
   * otherwise there is nothing to scroll.
   * @default false
   */
  stickyHeader?: boolean
  /**
   * Maximum height of the table area before it scrolls, for example 320
   * or '24rem'. Needed for `stickyHeader`.
   */
  maxHeight?: string | number
}
