import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '../Button'

export type TablePaginationProps = {
  /** Current page, starting at 0. */
  pageIndex: number
  pageSize: number
  /** Total number of rows across all pages. */
  rowCount: number
  onPageChange: (pageIndex: number) => void
}

export function TablePagination({
  pageIndex,
  pageSize,
  rowCount,
  onPageChange,
}: TablePaginationProps) {
  const pageCount = Math.max(1, Math.ceil(rowCount / pageSize))
  const start = rowCount === 0 ? 0 : pageIndex * pageSize + 1
  const end = Math.min((pageIndex + 1) * pageSize, rowCount)
  const canPrevious = pageIndex > 0
  const canNext = pageIndex < pageCount - 1

  return (
    <nav
      aria-label="Pagination"
      className="ds-flex ds-flex-wrap ds-items-center ds-justify-between ds-gap-3 ds-text-sm"
    >
      <p aria-live="polite" className="ds-text-muted-foreground">
        Showing {start} to {end} of {rowCount}
      </p>
      <div className="ds-flex ds-items-center ds-gap-2">
        <span className="ds-text-muted-foreground">
          Page {pageIndex + 1} of {pageCount}
        </span>
        <Button
          variant="primary"
          size="sm"
          disabled={!canPrevious}
          onClick={() => onPageChange(pageIndex - 1)}
        >
          <ChevronLeft />
          Previous
        </Button>
        <Button
          variant="primary"
          size="sm"
          disabled={!canNext}
          onClick={() => onPageChange(pageIndex + 1)}
        >
          Next
          <ChevronRight />
        </Button>
      </div>
    </nav>
  )
}
