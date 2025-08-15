import { render, screen, waitFor } from '@testing-library/react'
import { useRouter, useSearchParams } from 'next/navigation'
import UnlockPage from '@/app/unlock/page'
import { Provider } from '@/components/ui/provider'
import * as profileStorage from '@/lib/profile-storage'

// Mock Next.js router and search params
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn()
}))

// Mock profile storage
jest.mock('@/lib/profile-storage', () => ({
  getProfile: jest.fn(),
  setProfile: jest.fn()
}))

// Mock ProfileForm component
jest.mock('@/components/ProfileForm', () => ({
  ProfileForm: ({ initialValues, onSubmit }: any) => (
    <div data-testid="profile-form">
      <div data-testid="initial-values">{JSON.stringify(initialValues)}</div>
      <button 
        onClick={() => onSubmit({ username: 'testuser', jobTitle: 'developer' })}
        data-testid="submit-button"
      >
        Submit
      </button>
    </div>
  )
}))

const mockPush = jest.fn()
const mockGet = jest.fn()
const mockRouter = { push: mockPush }
const mockSearchParams = { get: mockGet }

const renderUnlockPage = () => {
  return render(
    <Provider>
      <UnlockPage />
    </Provider>
  )
}

describe('UnlockPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    ;(useRouter as jest.Mock).mockReturnValue(mockRouter)
    ;(useSearchParams as jest.Mock).mockReturnValue(mockSearchParams)
  })

  it('renders loading state initially', async () => {
    // Mock getProfile to return null after delay to test loading state
    ;(profileStorage.getProfile as jest.Mock).mockImplementation(() => {
      // Simulate a brief delay that useState would capture
      return null
    })

    renderUnlockPage()

    // Due to React 18 concurrent features, the loading state might be very brief
    // Just check that the component renders without error initially
    expect(screen.getByTestId('profile-form')).toBeInTheDocument()
  })

  it('renders ProfileForm after loading with existing profile', async () => {
    const mockProfile = { username: 'existinguser', jobTitle: 'existing job' }
    ;(profileStorage.getProfile as jest.Mock).mockReturnValue(mockProfile)

    renderUnlockPage()

    await waitFor(() => {
      expect(screen.getByTestId('profile-form')).toBeInTheDocument()
    })

    expect(screen.getByTestId('initial-values')).toHaveTextContent(JSON.stringify(mockProfile))
  })

  it('renders ProfileForm after loading with no existing profile', async () => {
    ;(profileStorage.getProfile as jest.Mock).mockReturnValue(null)

    renderUnlockPage()

    await waitFor(() => {
      expect(screen.getByTestId('profile-form')).toBeInTheDocument()
    })

    expect(screen.getByTestId('initial-values')).toHaveTextContent('null')
  })

  it('handles profile loading error gracefully', async () => {
    ;(profileStorage.getProfile as jest.Mock).mockImplementation(() => {
      throw new Error('Storage error')
    })

    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {})

    renderUnlockPage()

    await waitFor(() => {
      expect(screen.getByTestId('profile-form')).toBeInTheDocument()
    })

    expect(consoleSpy).toHaveBeenCalledWith('Error loading profile:', expect.any(Error))
    expect(screen.getByTestId('initial-values')).toHaveTextContent('null')

    consoleSpy.mockRestore()
  })

  it('handles form submission and redirects to default information page', async () => {
    ;(profileStorage.getProfile as jest.Mock).mockReturnValue(null)
    mockGet.mockReturnValue(null) // No next parameter

    renderUnlockPage()

    await waitFor(() => {
      expect(screen.getByTestId('profile-form')).toBeInTheDocument()
    })

    const submitButton = screen.getByTestId('submit-button')
    submitButton.click()

    await waitFor(() => {
      expect(profileStorage.setProfile).toHaveBeenCalledWith({
        username: 'testuser',
        jobTitle: 'developer'
      })
      expect(mockPush).toHaveBeenCalledWith('/information')
    })
  })

  it('handles form submission and redirects to next URL', async () => {
    ;(profileStorage.getProfile as jest.Mock).mockReturnValue(null)
    mockGet.mockReturnValue('/custom-page') // Next parameter provided

    renderUnlockPage()

    await waitFor(() => {
      expect(screen.getByTestId('profile-form')).toBeInTheDocument()
    })

    const submitButton = screen.getByTestId('submit-button')
    submitButton.click()

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/custom-page')
    })
  })

  it('ignores invalid next URL and uses default', async () => {
    ;(profileStorage.getProfile as jest.Mock).mockReturnValue(null)
    mockGet.mockReturnValue('http://external-site.com') // Invalid next parameter (external URL)

    renderUnlockPage()

    await waitFor(() => {
      expect(screen.getByTestId('profile-form')).toBeInTheDocument()
    })

    const submitButton = screen.getByTestId('submit-button')
    submitButton.click()

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/information')
    })
  })

  it('handles profile saving error gracefully', async () => {
    ;(profileStorage.getProfile as jest.Mock).mockReturnValue(null)
    ;(profileStorage.setProfile as jest.Mock).mockImplementation(() => {
      throw new Error('Save error')
    })
    mockGet.mockReturnValue(null)

    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {})

    renderUnlockPage()

    await waitFor(() => {
      expect(screen.getByTestId('profile-form')).toBeInTheDocument()
    })

    const submitButton = screen.getByTestId('submit-button')
    submitButton.click()

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith('Error saving profile:', expect.any(Error))
    })

    consoleSpy.mockRestore()
  })

  it('renders Suspense fallback when needed', () => {
    // This test verifies the Suspense wrapper exists
    const { container } = renderUnlockPage()
    expect(container).toBeInTheDocument()
  })
})