import { SortDirection } from '@tanstack/react-table'
import {
  ArrowDown01,
  ArrowDown10,
  ArrowDownAZ,
  ArrowDownZA,
  ArrowUpDown,
} from 'lucide-react'
import { SortKind } from './getSortKind'

const sortIcons = {
  text: { asc: ArrowDownAZ, desc: ArrowDownZA },
  number: {
    asc: ArrowDown01,
    desc: ArrowDown10,
  },
} as const

export const SortIcon = ({
  sorted,
  kind,
}: {
  sorted: false | SortDirection
  kind: SortKind
}) => {
  if (!sorted) {
    return <ArrowUpDown className="ds-size-4 ds-opacity-40" aria-hidden />
  }
  const Icon = sortIcons[kind][sorted]
  return <Icon className="ds-size-4" aria-hidden />
}
