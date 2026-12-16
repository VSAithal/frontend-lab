import type { Row } from '@tanstack/react-table'

export type SortKind = 'text' | 'number'

export const getSortKind = <TData>(
  rows: Row<TData>[],
  columnId: string,
): SortKind => {
  const row = rows.find((row) => {
    const value = row.getValue(columnId)
    console.log('row', row, columnId, value)
    return value !== null && value !== undefined && value !== ''
  })
  return typeof row?.getValue(columnId) === 'number' ? 'number' : 'text'
}
