import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { Pagination } from '@/components/Pagination'
import { Provider } from '@/components/ui/provider'

const ChakraWrapper = ({ children }: { children: React.ReactNode }) => (
  <Provider>{children}</Provider>
)

const renderPagination = (props: any) => {
  return render(
    <ChakraWrapper>
      <Pagination {...props} />
    </ChakraWrapper>
  )
}

describe('Pagination', () => {
  const mockOnPageChange = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Navigation Logic', () => {
    it('disables Previous button on first page', () => {
      renderPagination({
        currentPage: 1,
        totalPages: 5,
        onPageChange: mockOnPageChange
      })

      const prevButton = screen.getByRole('button', { name: /previous/i })
      expect(prevButton).toBeDisabled()
    })

    it('disables Next button on last page', () => {
      renderPagination({
        currentPage: 5,
        totalPages: 5,
        onPageChange: mockOnPageChange
      })

      const nextButton = screen.getByRole('button', { name: /next/i })
      expect(nextButton).toBeDisabled()
    })

    it('navigates to previous page when Previous clicked', async () => {
      renderPagination({
        currentPage: 3,
        totalPages: 5,
        onPageChange: mockOnPageChange
      })

      const prevButton = screen.getByRole('button', { name: /previous/i })
      fireEvent.click(prevButton)

      await waitFor(() => {
        expect(mockOnPageChange).toHaveBeenCalledWith(2)
      })
    })

    it('navigates to next page when Next clicked', async () => {
      renderPagination({
        currentPage: 3,
        totalPages: 5,
        onPageChange: mockOnPageChange
      })

      const nextButton = screen.getByRole('button', { name: /next/i })
      fireEvent.click(nextButton)

      await waitFor(() => {
        expect(mockOnPageChange).toHaveBeenCalledWith(4)
      })
    })
  })

  describe('Page Information', () => {
    it('displays current page numbers correctly', () => {
      renderPagination({
        currentPage: 3,
        totalPages: 5,
        onPageChange: mockOnPageChange
      })

      // Check for current page button
      const currentPageButton = screen.getByRole('button', { name: /page 3/i })
      expect(currentPageButton).toBeInTheDocument()
      expect(currentPageButton).toHaveAttribute('aria-current', 'page')
    })

    it('handles single page correctly', () => {
      renderPagination({
        currentPage: 1,
        totalPages: 1,
        onPageChange: mockOnPageChange
      })

      // Check for single page
      const pageButton = screen.getByRole('button', { name: /page 1/i })
      expect(pageButton).toBeInTheDocument()
      expect(pageButton).toHaveAttribute('aria-current', 'page')

      const prevButton = screen.getByRole('button', { name: /previous/i })
      const nextButton = screen.getByRole('button', { name: /next/i })

      expect(prevButton).toBeDisabled()
      expect(nextButton).toBeDisabled()
    })
  })
})