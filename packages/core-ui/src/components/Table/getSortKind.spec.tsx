import type { Row } from '@tanstack/react-table'
import { getSortKind } from './getSortKind'

const rowsOf = (values: unknown[]) =>
  values.map((value) => ({
    getValue: () => value,
  })) as unknown as Row<unknown>[]

describe('getSortKind', () => {
  it('detects numbers', () => {
    expect(getSortKind(rowsOf([3, 1]), 'numberColId')).toBe('number')
  })
  it('detects text', () => {
    expect(getSortKind(rowsOf(['a', 'b']), 'textColId')).toBe('text')
  })
  it('skips empty values before deciding', () => {
    expect(getSortKind(rowsOf([null, undefined, '', 5]), 'textRowId')).toBe(
      'number',
    )
  })
  it('falls back to text with no rows', () => {
    expect(getSortKind(rowsOf([]), 'x')).toBe('text')
  })
})
