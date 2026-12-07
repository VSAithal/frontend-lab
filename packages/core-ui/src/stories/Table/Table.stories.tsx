import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createColumnHelper,
  type PaginationState,
  type SortingState,
} from '@tanstack/react-table'
import { Table } from '@components/Table'
import { useMemo, useState } from 'react'

type Repo = {
  name: string
  language: string
  stars: number
}
const repos: Repo[] = [
  { name: 'devinsight', language: 'TypeScript', stars: 42 },
  { name: 'portfolio', language: 'TypeScript', stars: 28 },
  { name: 'core-ui', language: 'TypeScript', stars: 31 },
  { name: 'react-experiments', language: '', stars: 19 },
  { name: 'dotfiles', language: 'Shell', stars: 7 },
  { name: 'nextjs', language: 'TypeScript', stars: 15 },
]

const manyRepos: Repo[] = Array.from({ length: 25 }, (_, i) => ({
  name: `repo-${i + 1}`,
  language: i % 3 === 0 ? 'JavaScript' : 'TypeScript',
  stars: (i * 7) % 50,
}))

const noRepos: Repo[] = []
const columnHelper = createColumnHelper<Repo>()

const columns = [
  columnHelper.accessor('name', {
    header: 'Repository Name',
  }),
  columnHelper.accessor('language', {
    header: 'Language',
    cell: (value) => value.getValue() || 'N/A',
  }),
  columnHelper.accessor('stars', {
    header: 'Stars',
  }),
]
const meta: Meta<typeof Table<Repo>> = {
  tags: ['autodocs'],
  title: 'Components/Table',
  component: Table,
  args: {
    data: repos,
    columns,
    caption: 'Repositories',
  },
}
export default meta

type Story = StoryObj<typeof Table<Repo>>

export const Default: Story = {}

export const Loading: Story = {
  args: { isLoading: true },
}
export const LoadingPaginated: Story = {
  args: {
    isLoading: true,
    enablePagination: true,
    initialPagination: { pageIndex: 0, pageSize: 5 },
  },
}

export const Empty: Story = {
  args: { data: noRepos },
}
export const EmptyCustomMessage: Story = {
  args: {
    data: noRepos,
    emptyMessage: 'This user has no public repositories.',
  },
}
export const StickyHeader: Story = {
  args: { data: manyRepos, stickyHeader: true, maxHeight: 200 },
}

export const HideCaptionTable: Story = {
  args: {
    hideCaption: true,
  },
}

export const WithGetRowId: Story = {
  args: {
    getRowId: (repo) => repo.name,
  },
}

export const InitialSorting: Story = {
  args: {
    initialSorting: [{ id: 'stars', desc: true }],
  },
}

const ControlledExample = () => {
  const [sorting, setSorting] = useState<SortingState>([])
  return (
    <div className="ds-grid ds-gap-3">
      <Table
        data={repos}
        columns={columns}
        caption="Repositories"
        sorting={sorting}
        onSortingChange={setSorting}
      />
      <pre className="ds-text-xs ds-text-muted-foreground">
        {JSON.stringify(sorting)}
      </pre>
    </div>
  )
}

export const ControlledSorting: Story = {
  render: () => <ControlledExample />,
}
export const ManualSorting: Story = {
  args: {
    manualSorting: true,
    initialSorting: [{ id: 'stars', desc: true }],
  },
}

export const Paginated: Story = {
  args: {
    data: manyRepos,
    enablePagination: true,
    initialPagination: {
      pageIndex: 0,
      pageSize: 5,
    },
  },
}

export const PaginatedAndSorted: Story = {
  args: {
    data: manyRepos,
    enablePagination: true,
    initialPagination: { pageIndex: 0, pageSize: 5 },
    initialSorting: [{ id: 'stars', desc: true }],
  },
}

const ServerPaginationExample = () => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5,
  })

  const pageRows = useMemo(() => {
    const start = pagination.pageIndex * pagination.pageSize
    return manyRepos.slice(start, start + pagination.pageSize)
  }, [pagination])

  return (
    <Table
      data={pageRows}
      columns={columns}
      caption="Repositories (Server Pagination Example)"
      enablePagination
      manualPagination
      pagination={pagination}
      onPaginationChange={setPagination}
      rowCount={manyRepos.length}
    />
  )
}
export const ServerPagination: Story = {
  render: () => <ServerPaginationExample />,
}
