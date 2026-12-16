import { createColumnHelper } from '@tanstack/react-table'
import { render, screen, within } from '@testing-library/react'
import { Table } from './Table'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { axe } from 'jest-axe'
import { describe, it, expect } from 'vitest'

type Repo = { name: string; stars: number }

const data: Repo[] = [
  { name: 'Vineeth', stars: 30 },
  { name: 'Aneesh', stars: 20 },
  { name: 'Kruthik', stars: 190 },
]

const manyRows: Repo[] = Array.from({ length: 12 }, (_, i) => ({
  name: `repo-${String(i + 1).padStart(2, '0')}`,
  stars: i,
}))
const columnHelper = createColumnHelper<Repo>()

const columns = [
  columnHelper.accessor('name', { header: 'Name' }),
  columnHelper.accessor('stars', { header: 'Stars' }),
]

const bodyNames = () =>
  screen
    .getAllByRole('row')
    .slice(1)
    .map((row) => within(row).getAllByRole('cell')[0].textContent)

describe('core-ui/Table', () => {
  describe('rendering', () => {
    it('renders caption, headers and rows', () => {
      render(<Table data={data} columns={columns} caption="Repositories" />)
      expect(
        screen.getByRole('table', { name: 'Repositories' }),
      ).toBeInTheDocument()
      expect(screen.getAllByRole('columnheader')).toHaveLength(2)
      expect(bodyNames()).toEqual(['Vineeth', 'Aneesh', 'Kruthik'])
    })

    it('keeps a hidden caption in the DOM', () => {
      render(
        <Table
          data={data}
          columns={columns}
          caption="Repositories"
          hideCaption
        />,
      )
      expect(screen.getByText('Repositories')).toHaveClass('ds-sr-only')
    })
  })
  describe('sorting', () => {
    it('sorts text ascending first, then descending, then clears', async () => {
      const user = userEvent.setup()
      render(<Table data={data} columns={columns} caption="Repositories" />)

      const nameSortButton = screen.getByRole('button', { name: 'Name' })
      const sortHeader = screen.getByRole('columnheader', { name: /Name/i })

      expect(sortHeader).toHaveAttribute('aria-sort', 'none')
      expect(nameSortButton).toBeInTheDocument()

      await user.click(nameSortButton)
      expect(bodyNames()).toEqual(['Aneesh', 'Kruthik', 'Vineeth'])
      expect(sortHeader).toHaveAttribute('aria-sort', 'ascending')

      await user.click(nameSortButton)
      expect(bodyNames()).toEqual(['Vineeth', 'Kruthik', 'Aneesh'])
      expect(sortHeader).toHaveAttribute('aria-sort', 'descending')

      await user.click(nameSortButton)
      expect(bodyNames()).toEqual(['Vineeth', 'Aneesh', 'Kruthik'])
      expect(sortHeader).toHaveAttribute('aria-sort', 'none')
    })

    it('sorts numbers descending first, then ascending, then clears', async () => {
      const user = userEvent.setup()
      render(<Table data={data} columns={columns} caption="Repositories" />)

      const starsSortButton = screen.getByRole('button', { name: 'Stars' })
      const sortHeader = screen.getByRole('columnheader', { name: /Stars/i })

      expect(starsSortButton).toBeInTheDocument()
      expect(sortHeader).toBeInTheDocument()

      await user.click(starsSortButton)
      expect(bodyNames()).toEqual(['Kruthik', 'Vineeth', 'Aneesh'])
      expect(sortHeader).toHaveAttribute('aria-sort', 'descending')

      await user.click(starsSortButton)
      expect(bodyNames()).toEqual(['Aneesh', 'Vineeth', 'Kruthik'])
      expect(sortHeader).toHaveAttribute('aria-sort', 'ascending')

      await user.click(starsSortButton)
      expect(bodyNames()).toEqual(['Vineeth', 'Aneesh', 'Kruthik'])
      expect(sortHeader).toHaveAttribute('aria-sort', 'none')
    })

    it('applies initialSorting', () => {
      render(
        <Table
          data={data}
          columns={columns}
          caption="Repositories"
          initialSorting={[{ id: 'name', desc: true }]}
        />,
      )
      expect(bodyNames()).toEqual(['Vineeth', 'Kruthik', 'Aneesh'])
    })

    it('does not sort by itself in controlled mode', async () => {
      const user = userEvent.setup()
      const onSortingChange = vi.fn()

      render(
        <Table
          data={data}
          columns={columns}
          caption="Repositories"
          sorting={[]}
          onSortingChange={onSortingChange}
        />,
      )

      await user.click(screen.getByRole('button', { name: 'Name' }))
      expect(onSortingChange).toHaveBeenCalledWith([
        { id: 'name', desc: false },
      ])
      expect(bodyNames()).toEqual(['Vineeth', 'Aneesh', 'Kruthik']) // remains as default
    })

    it('shows the sort state but keeps the given row order with manualSorting', () => {
      render(
        <Table
          data={data}
          columns={columns}
          caption="Repositories"
          manualSorting
          initialSorting={[{ id: 'stars', desc: true }]}
        />,
      )
      expect(
        screen.getByRole('columnheader', { name: /Stars/i }),
      ).toHaveAttribute('aria-sort', 'descending')
      expect(bodyNames()).toEqual(['Vineeth', 'Aneesh', 'Kruthik'])
    })

    it('still sorts when only a notification handler is passed', async () => {
      const user = userEvent.setup()
      const onSortingChange = vi.fn()
      render(
        <Table
          data={data}
          columns={columns}
          caption="Repositories"
          onSortingChange={onSortingChange}
        />,
      )

      await user.click(screen.getByRole('button', { name: 'Name' }))

      expect(bodyNames()).toEqual(['Aneesh', 'Kruthik', 'Vineeth'])
      expect(onSortingChange).toHaveBeenCalledWith([
        { id: 'name', desc: false },
      ])
    })
  })
  describe('Pagination', () => {
    const renderPaginated = () =>
      render(
        <Table
          data={manyRows}
          columns={columns}
          caption="Repositories"
          enablePagination
          initialPagination={{ pageIndex: 0, pageSize: 5 }}
        />,
      )
    it('shows one page and moves with Next and Previous', async () => {
      renderPaginated()
      const user = userEvent.setup()

      expect(bodyNames()).toHaveLength(5)
      expect(screen.getByText('Showing 1 to 5 of 12')).toBeInTheDocument()
      expect(screen.getByText('Page 1 of 3')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /Previous/i })).toBeDisabled()

      await user.click(screen.getByRole('button', { name: /next/i }))
      expect(screen.getByText('Showing 6 to 10 of 12')).toBeInTheDocument()
      expect(screen.getByText('Page 2 of 3')).toBeInTheDocument()
      expect(bodyNames()[0]).toBe('repo-06')

      await user.click(screen.getByRole('button', { name: /previous/i }))
      expect(bodyNames()[0]).toBe('repo-01')
    })
    it('disables Next on the last page', async () => {
      const user = userEvent.setup()
      renderPaginated()
      const nextButton = screen.getByRole('button', { name: /next/i })
      await user.click(nextButton)
      await user.click(nextButton)

      expect(screen.getByText('Showing 11 to 12 of 12')).toBeInTheDocument()
      expect(nextButton).toBeDisabled()
    })
    it('returns to page 1 when the sort changes', async () => {
      const user = userEvent.setup()
      renderPaginated()

      await user.click(screen.getByRole('button', { name: /next/i }))
      await user.click(screen.getByRole('button', { name: 'Name' }))

      expect(await screen.findByText('Page 1 of 3')).toBeInTheDocument()
    })
    it('uses rowCount for the total with manual pagination', () => {
      render(
        <Table
          data={manyRows.slice(0, 5)}
          columns={columns}
          caption="Repositories"
          enablePagination
          manualPagination
          rowCount={12}
          pagination={{ pageIndex: 0, pageSize: 5 }}
          onPaginationChange={vi.fn()}
        />,
      )
      expect(screen.getByText('Page 1 of 3')).toBeInTheDocument()
      expect(screen.getByText('Showing 1 to 5 of 12')).toBeInTheDocument()
    })
  })

  describe('states', () => {
    it('shows skeleton rows and hides pagination while loading', () => {
      render(
        <Table
          data={[]}
          columns={columns}
          caption="Repositories"
          isLoading
          enablePagination
          loadingRowCount={5}
        />,
      )

      expect(screen.getByRole('table')).toHaveAttribute('aria-busy', 'true')
      expect(screen.getAllByRole('row')).toHaveLength(6)
      expect(
        screen.queryByRole('navigation', { name: 'Pagination' }),
      ).not.toBeInTheDocument()
    })

    it('shows the default empty message across all columns', () => {
      render(<Table data={[]} columns={columns} caption="Repositories" />)
      expect(
        screen.getByText('No data available').closest('td'),
      ).toHaveAttribute('colspan', '2')
    })

    it('shows a custom empty message', () => {
      render(
        <Table
          data={[]}
          columns={columns}
          caption="Repositories"
          emptyMessage="Nothing here"
        />,
      )
      expect(screen.getByText('Nothing here')).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('has no violations by default', async () => {
      const { container } = render(
        <Table data={data} caption="Repositories" columns={columns} />,
      )
      expect(await axe(container)).toHaveNoViolations()
    })
    it('has no violations when paginated', async () => {
      const { container } = render(
        <Table
          data={data}
          columns={columns}
          caption="Repositories"
          enablePagination
        />,
      )
      expect(await axe(container)).toHaveNoViolations()
    })
    it('has no violations while loading', async () => {
      const { container } = render(
        <Table
          data={data}
          columns={columns}
          caption="Repositories"
          isLoading
        />,
      )
      expect(await axe(container)).toHaveNoViolations()
    })
  })
})
