import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MockedResponse } from '@apollo/client/testing'
import { CharacterGrid } from '@/components/CharacterGrid'
import { GET_CHARACTERS } from '@/lib/apollo-client'
import { createMockProvider, mockCharactersResponse } from '@/lib/test-utils/apollo-mock'

const mockOnCharacterClick = jest.fn()

const successMock: MockedResponse = {
  request: {
    query: GET_CHARACTERS,
    variables: { page: 1 }
  },
  result: {
    data: mockCharactersResponse
  }
}

const errorMock: MockedResponse = {
  request: {
    query: GET_CHARACTERS,
    variables: { page: 1 }
  },
  error: new Error('Failed to fetch characters')
}

const emptyResultsMock: MockedResponse = {
  request: {
    query: GET_CHARACTERS,
    variables: { page: 1 }
  },
  result: {
    data: {
      characters: {
        info: {
          count: 0,
          pages: 0,
          next: null,
          prev: null
        },
        results: []
      }
    }
  }
}

describe('CharacterGrid', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Data Loading', () => {
    it('displays loading state while fetching', async () => {
      const loadingMock: MockedResponse = {
        request: {
          query: GET_CHARACTERS,
          variables: { page: 1 }
        },
        delay: 100000
      }

      const MockProvider = createMockProvider([loadingMock])

      render(
        <MockProvider>
          <CharacterGrid page={1} onCharacterClick={mockOnCharacterClick} />
        </MockProvider>
      )

      expect(screen.getByText(/loading/i)).toBeInTheDocument()
    })

    it('shows characters after data loads', async () => {
      const MockProvider = createMockProvider([successMock])

      render(
        <MockProvider>
          <CharacterGrid page={1} onCharacterClick={mockOnCharacterClick} />
        </MockProvider>
      )

      await waitFor(() => {
        expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
        expect(screen.getByText('Morty Smith')).toBeInTheDocument()
      })
    })

    it('handles empty results gracefully', async () => {
      const MockProvider = createMockProvider([emptyResultsMock])

      render(
        <MockProvider>
          <CharacterGrid page={1} onCharacterClick={mockOnCharacterClick} />
        </MockProvider>
      )

      await waitFor(() => {
        expect(screen.getByText(/no data available/i)).toBeInTheDocument()
      })
    })
  })

  describe('User Interactions', () => {
    it('calls onCharacterClick when character is selected', async () => {
      const MockProvider = createMockProvider([successMock])

      render(
        <MockProvider>
          <CharacterGrid page={1} onCharacterClick={mockOnCharacterClick} />
        </MockProvider>
      )

      await waitFor(() => {
        expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
      })

      const rickCard = screen.getByLabelText(/character card.*rick sanchez/i)
      fireEvent.click(rickCard)

      expect(mockOnCharacterClick).toHaveBeenCalledWith(expect.objectContaining({
        id: '1',
        name: 'Rick Sanchez'
      }))
    })
  })

  describe('Error Handling', () => {
    it('displays error message and retry option', async () => {
      const MockProvider = createMockProvider([errorMock, successMock])

      render(
        <MockProvider>
          <CharacterGrid page={1} onCharacterClick={mockOnCharacterClick} />
        </MockProvider>
      )

      await waitFor(() => {
        expect(screen.getByText(/something went wrong/i)).toBeInTheDocument()
      })

      const retryButton = screen.getByText(/try again/i)
      fireEvent.click(retryButton)

      await waitFor(() => {
        expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
      })
    })
  })
})