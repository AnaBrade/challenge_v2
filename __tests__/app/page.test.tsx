import { render, screen } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import Home from '@/app/page'
import { Provider } from '@/components/ui/provider'
import * as profileStorage from '@/lib/profile-storage'

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: jest.fn()
}))

// Mock profile storage
jest.mock('@/lib/profile-storage', () => ({
  hasValidProfile: jest.fn()
}))

const mockPush = jest.fn()
const mockRouter = {
  push: mockPush
}

const renderHome = () => {
  return render(
    <Provider>
      <Home />
    </Provider>
  )
}

describe('Home Page', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    ;(useRouter as jest.Mock).mockReturnValue(mockRouter)
  })

  it('renders loading state', () => {
    ;(profileStorage.hasValidProfile as jest.Mock).mockReturnValue(true)

    renderHome()

    expect(screen.getByText('Rick & Morty Challenge')).toBeInTheDocument()
    expect(screen.getByText('Loading...')).toBeInTheDocument()
    // Check for spinner by class instead of role
    const { container } = renderHome()
    expect(container.querySelector('.chakra-spinner')).toBeInTheDocument()
  })

  it('redirects to information page when user has valid profile', () => {
    ;(profileStorage.hasValidProfile as jest.Mock).mockReturnValue(true)

    renderHome()

    expect(mockPush).toHaveBeenCalledWith('/information')
  })

  it('redirects to unlock page when user has no valid profile', () => {
    ;(profileStorage.hasValidProfile as jest.Mock).mockReturnValue(false)

    renderHome()

    expect(mockPush).toHaveBeenCalledWith('/unlock')
  })

  it('redirects to unlock page when profile check throws error', () => {
    ;(profileStorage.hasValidProfile as jest.Mock).mockImplementation(() => {
      throw new Error('Storage error')
    })

    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {})

    renderHome()

    expect(consoleSpy).toHaveBeenCalledWith('Error checking profile on home page:', expect.any(Error))
    expect(mockPush).toHaveBeenCalledWith('/unlock')

    consoleSpy.mockRestore()
  })

  it('displays correct heading and loading message', () => {
    ;(profileStorage.hasValidProfile as jest.Mock).mockReturnValue(true)

    renderHome()

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Rick & Morty Challenge')
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('applies correct styles and layout', () => {
    ;(profileStorage.hasValidProfile as jest.Mock).mockReturnValue(true)

    const { container } = renderHome()

    // Check if the main container has the expected structure
    const mainBox = container.firstChild
    expect(mainBox).toBeInTheDocument()
  })
})