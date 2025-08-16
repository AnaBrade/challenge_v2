import { render, screen, waitFor } from '@testing-library/react'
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

  it('renders loading state with title and spinner', () => {
    ;(profileStorage.hasValidProfile as jest.Mock).mockReturnValue(true)

    const { container } = renderHome()

    expect(screen.getByText('Rick & Morty Challenge')).toBeInTheDocument()
    expect(screen.getByText('Loading...')).toBeInTheDocument()
    expect(container.querySelector('.chakra-spinner')).toBeInTheDocument()
  })

  it('redirects to information page when user has valid profile', async () => {
    ;(profileStorage.hasValidProfile as jest.Mock).mockReturnValue(true)

    renderHome()

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/information')
    })
  })

  it('redirects to unlock page when user has no valid profile', async () => {
    ;(profileStorage.hasValidProfile as jest.Mock).mockReturnValue(false)

    renderHome()

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/unlock')
    })
  })

  it('redirects to unlock page when profile check throws error', async () => {
    ;(profileStorage.hasValidProfile as jest.Mock).mockImplementation(() => {
      throw new Error('Storage error')
    })

    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {})

    renderHome()

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith('Error checking profile on home page:', expect.any(Error))
      expect(mockPush).toHaveBeenCalledWith('/unlock')
    })

    consoleSpy.mockRestore()
  })

})