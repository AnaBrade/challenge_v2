import React from 'react'
import { render, screen } from '@testing-library/react'
import InformationPage from '@/app/information/page'
import '@testing-library/jest-dom'

// Mock the useAuthCheck hook
jest.mock('@/lib/hooks/use-auth-check', () => ({
  useAuthCheck: jest.fn()
}))

// Mock the ProfileHeader component
jest.mock('@/components/ProfileHeader', () => ({
  ProfileHeader: () => <div data-testid="profile-header">Profile Header</div>
}))

// Mock Chakra UI components to avoid structuredClone issues
jest.mock('@chakra-ui/react', () => ({
  Box: ({ children }: any) => <div data-testid="box">{children}</div>,
  Heading: ({ children, as }: any) => React.createElement(as || 'h1', { 'data-testid': 'heading' }, children),
  Text: ({ children }: any) => <p data-testid="text">{children}</p>
}))

// Mock messages
jest.mock('@/messages', () => ({
  messages: {
    pages: {
      information: 'Character Information'
    },
    states: {
      loading: 'Loading...'
    }
  }
}))

describe('InformationPage', () => {
  const mockUseAuthCheck = require('@/lib/hooks/use-auth-check').useAuthCheck as jest.MockedFunction<any>

  beforeEach(() => {
    jest.clearAllMocks()
    // Default to authenticated user for existing tests
    mockUseAuthCheck.mockReturnValue(true)
  })

  describe('Authentication Protection', () => {
    it('should call useAuthCheck hook on render', () => {
      render(<InformationPage />)

      expect(mockUseAuthCheck).toHaveBeenCalledTimes(1)
    })

    it('should show loading state when user is not authenticated', () => {
      mockUseAuthCheck.mockReturnValue(false)

      render(<InformationPage />)

      expect(screen.getByText('Loading...')).toBeInTheDocument()
      expect(screen.queryByText('Character Information')).not.toBeInTheDocument()
    })

    it('should render page content when user is authenticated', () => {
      mockUseAuthCheck.mockReturnValue(true)

      render(<InformationPage />)

      expect(screen.getByText('Character Information')).toBeInTheDocument()
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument()
    })

    it('should use default redirect path in useAuthCheck', () => {
      render(<InformationPage />)

      expect(mockUseAuthCheck).toHaveBeenCalledWith()
    })
  })

  describe('Page Content (when authenticated)', () => {
    beforeEach(() => {
      mockUseAuthCheck.mockReturnValue(true)
    })

    it('should render the page heading', () => {
      render(<InformationPage />)

      expect(screen.getByText('Character Information')).toBeInTheDocument()
    })

    it('should render placeholder content for Phase 6', () => {
      render(<InformationPage />)

      expect(screen.getByText('Character grid will be added in Phase 6')).toBeInTheDocument()
      expect(screen.getByText('This page will contain the CharacterGrid, Pagination, and CharacterModal components.')).toBeInTheDocument()
    })

    it('should have proper heading structure', () => {
      render(<InformationPage />)

      const heading = screen.getByRole('heading', { name: 'Character Information' })
      expect(heading).toBeInTheDocument()
      expect(heading.tagName).toBe('H1')
    })

    it('should render without errors', () => {
      const { container } = render(<InformationPage />)

      expect(container.firstChild).toBeTruthy()
    })

    it('should render all expected UI elements', () => {
      render(<InformationPage />)

      // Should have ProfileHeader
      expect(screen.getByTestId('profile-header')).toBeInTheDocument()

      // Should have a box container
      expect(screen.getByTestId('box')).toBeInTheDocument()

      // Should have heading
      expect(screen.getByTestId('heading')).toBeInTheDocument()

      // Should have text elements
      expect(screen.getAllByTestId('text')).toHaveLength(2)
    })
  })
})