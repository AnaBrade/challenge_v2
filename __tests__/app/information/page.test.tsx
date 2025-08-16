import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MockedResponse } from '@apollo/client/testing'
import { useRouter, useSearchParams } from 'next/navigation'
import InformationPage from '@/app/information/page'
import { GET_CHARACTERS } from '@/lib/apollo-client'
import { createMockProvider, mockCharactersResponse } from '@/lib/test-utils/apollo-mock'
import '@testing-library/jest-dom'

// Mock the useAuthCheck hook
jest.mock('@/lib/hooks/use-auth-check', () => ({
  useAuthCheck: jest.fn()
}))

// Mock the ProfileHeader component
jest.mock('@/components/ProfileHeader', () => ({
  ProfileHeader: () => <div data-testid="profile-header">Profile Header</div>
}))

// Mock Next.js router for URL state management
const mockPush = jest.fn()
const mockReplace = jest.fn()
const mockSearchParamsGet = jest.fn((key: string) => key === 'page' ? '1' : null) as jest.MockedFunction<(key: string) => string | null>

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
  usePathname: () => '/information'
}))

const mockUseRouter = useRouter as jest.MockedFunction<typeof useRouter>
const mockUseSearchParams = useSearchParams as jest.MockedFunction<typeof useSearchParams>

// Mock messages
jest.mock('@/messages', () => ({
  messages: {
    pages: {
      information: 'Character Information'
    },
    states: {
      loading: 'Loading...',
      error: 'Something went wrong',
      noData: 'No data available',
      retry: 'Try again'
    },
    navigation: {
      previous: 'Previous',
      next: 'Next',
      page: 'Page',
      of: 'of'
    },
    a11y: {
      pagination: 'Pagination navigation',
      characterGrid: 'Character grid',
      characterCard: 'Character card',
      characterImage: 'Character image for',
      closeModal: 'Close modal'
    },
    character: {
      close: 'Close',
      status: 'Status',
      species: 'Species',
      type: 'Type',
      gender: 'Gender',
      origin: 'Origin',
      location: 'Location',
      unknown: 'Unknown'
    }
  }
}))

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

describe('InformationPage', () => {
  const mockUseAuthCheck = require('@/lib/hooks/use-auth-check').useAuthCheck as jest.MockedFunction<any>

  beforeEach(() => {
    jest.clearAllMocks()
    mockPush.mockClear()
    mockReplace.mockClear()
    mockSearchParamsGet.mockReturnValue('1')

    // Setup router mocks
    mockUseRouter.mockReturnValue({
      push: mockPush,
      replace: mockReplace,
      back: jest.fn(),
      forward: jest.fn(),
      refresh: jest.fn(),
      prefetch: jest.fn()
    })

    mockUseSearchParams.mockReturnValue({
      get: mockSearchParamsGet,
      getAll: jest.fn(),
      has: jest.fn(),
      keys: jest.fn(),
      values: jest.fn(),
      entries: jest.fn(),
      forEach: jest.fn(),
      toString: jest.fn(),
      append: jest.fn(),
      delete: jest.fn(),
      set: jest.fn(),
      sort: jest.fn(),
      size: 0,
      [Symbol.iterator]: jest.fn()
    })

    // Default to authenticated user for existing tests
    mockUseAuthCheck.mockReturnValue(true)
  })

  describe('Authentication Protection', () => {
    it('should call useAuthCheck hook on render', () => {
      const MockProvider = createMockProvider([successMock])
      render(
        <MockProvider>
          <InformationPage />
        </MockProvider>
      )

      expect(mockUseAuthCheck).toHaveBeenCalledTimes(1)
    })

    it('should show loading state when user is not authenticated', () => {
      mockUseAuthCheck.mockReturnValue(false)
      const MockProvider = createMockProvider([])

      render(
        <MockProvider>
          <InformationPage />
        </MockProvider>
      )

      expect(screen.getByText('Loading...')).toBeInTheDocument()
    })

    it('should render page content when user is authenticated', async () => {
      mockUseAuthCheck.mockReturnValue(true)
      const MockProvider = createMockProvider([successMock])

      render(
        <MockProvider>
          <InformationPage />
        </MockProvider>
      )

      expect(screen.getByText('Character Information')).toBeInTheDocument()

      // Wait for GraphQL data to load before checking for loading state
      await waitFor(() => {
        expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
      })
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument()
    })
  })

  describe('Character Data Integration', () => {
    beforeEach(() => {
      mockUseAuthCheck.mockReturnValue(true)
    })

    it('should fetch characters on mount', async () => {
      const MockProvider = createMockProvider([successMock])

      render(
        <MockProvider>
          <InformationPage />
        </MockProvider>
      )

      await waitFor(() => {
        expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
        expect(screen.getByText('Morty Smith')).toBeInTheDocument()
      })
    })

    it('should display pagination controls', async () => {
      const MockProvider = createMockProvider([successMock])

      render(
        <MockProvider>
          <InformationPage />
        </MockProvider>
      )

      await waitFor(() => {
        expect(screen.getByRole('button', { name: /previous page/i })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /next page/i })).toBeInTheDocument()
        // Check for page 1 button in the new pagination format
        expect(screen.getByRole('button', { name: /page 1/i })).toBeInTheDocument()
      })
    })

    it('should handle character click to open modal', async () => {
      const MockProvider = createMockProvider([successMock])

      render(
        <MockProvider>
          <InformationPage />
        </MockProvider>
      )

      await waitFor(() => {
        expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
      })

      const rickCard = screen.getByLabelText(/character card.*rick sanchez/i)
      fireEvent.click(rickCard)

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument()
      })
    })

    it('should handle GraphQL errors gracefully', async () => {
      const MockProvider = createMockProvider([errorMock])

      render(
        <MockProvider>
          <InformationPage />
        </MockProvider>
      )

      await waitFor(() => {
        expect(screen.getByText(/something went wrong/i)).toBeInTheDocument()
      })
    })
  })

  describe('URL State Management', () => {
    beforeEach(() => {
      mockUseAuthCheck.mockReturnValue(true)
    })

    it('should sync page changes with URL', async () => {
      const page2Mock: MockedResponse = {
        request: {
          query: GET_CHARACTERS,
          variables: { page: 2 }
        },
        result: {
          data: {
            characters: {
              info: {
                count: 826,
                pages: 42,
                next: 3,
                prev: 1
              },
              results: [mockCharactersResponse.characters.results[0]]
            }
          }
        }
      }

      const MockProvider = createMockProvider([successMock, page2Mock])

      render(
        <MockProvider>
          <InformationPage />
        </MockProvider>
      )

      await waitFor(() => {
        expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
      })

      // Wait for pagination to be properly initialized with totalPages > 1
      await waitFor(() => {
        const nextButton = screen.getByRole('button', { name: /next page/i })
        expect(nextButton).not.toBeDisabled()
      })

      // Now click the next button to navigate to page 2
      const nextButton = screen.getByRole('button', { name: /next page/i })
      fireEvent.click(nextButton)

      await waitFor(() => {
        expect(mockReplace).toHaveBeenCalledWith('/information?page=2')
      })
    })

    it('should load correct page from URL parameter', async () => {
      // Mock URL parameter for page 2
      mockSearchParamsGet.mockReturnValue('2')

      const page2Mock: MockedResponse = {
        request: {
          query: GET_CHARACTERS,
          variables: { page: 2 }
        },
        result: {
          data: mockCharactersResponse
        }
      }

      const MockProvider = createMockProvider([page2Mock])

      render(
        <MockProvider>
          <InformationPage />
        </MockProvider>
      )

      await waitFor(() => {
        // Check for page 2 button in the new pagination format
        expect(screen.getByRole('button', { name: /page 2/i })).toBeInTheDocument()
      })
    })
  })

  describe('User Journey', () => {
    beforeEach(() => {
      mockUseAuthCheck.mockReturnValue(true)
    })

    it('should allow complete character viewing workflow', async () => {
      const MockProvider = createMockProvider([successMock])

      render(
        <MockProvider>
          <InformationPage />
        </MockProvider>
      )

      // Wait for characters to load
      await waitFor(() => {
        expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
      })

      // Open character modal
      const rickCard = screen.getByLabelText(/character card.*rick sanchez/i)
      fireEvent.click(rickCard)

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument()
      })

      // Close modal and continue using the page
      const closeButton = screen.getByRole('button', { name: /close/i })
      fireEvent.click(closeButton)

      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
        expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
      })
    })
  })
})