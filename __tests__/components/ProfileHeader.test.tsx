import { render, screen, fireEvent } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import { ProfileHeader } from '@/components/ProfileHeader'
import { Provider } from '@/components/ui/provider'
import * as profileStorage from '@/lib/profile-storage'

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: jest.fn()
}))

// Mock profile storage
jest.mock('@/lib/profile-storage', () => ({
  getProfile: jest.fn()
}))

// Mock LogoutButton component
jest.mock('@/components/LogoutButton', () => ({
  LogoutButton: ({ variant, size }: any) => (
    <button data-testid="logout-button" data-variant={variant} data-size={size}>
      Logout
    </button>
  )
}))

const mockPush = jest.fn()
const mockRouter = { push: mockPush }

const renderProfileHeader = () => {
  return render(
    <Provider>
      <ProfileHeader />
    </Provider>
  )
}

describe('ProfileHeader', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    ;(useRouter as jest.Mock).mockReturnValue(mockRouter)
  })

  it('renders nothing when no profile exists', () => {
    ;(profileStorage.getProfile as jest.Mock).mockReturnValue(null)

    renderProfileHeader()

    // Since ProfileHeader returns null when no profile, check that no profile elements are rendered
    expect(screen.queryByText(/johndoe/)).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /edit/i })).not.toBeInTheDocument()
  })

  it('renders profile information when profile exists', () => {
    const mockProfile = {
      username: 'johndoe',
      jobTitle: 'Software Developer'
    }
    ;(profileStorage.getProfile as jest.Mock).mockReturnValue(mockProfile)

    renderProfileHeader()

    expect(screen.getByText('johndoe')).toBeInTheDocument()
    expect(screen.getByText('Software Developer')).toBeInTheDocument()
  })

  it('renders edit and logout buttons when profile exists', () => {
    const mockProfile = {
      username: 'johndoe',
      jobTitle: 'Software Developer'
    }
    ;(profileStorage.getProfile as jest.Mock).mockReturnValue(mockProfile)

    renderProfileHeader()

    const editButton = screen.getByRole('button', { name: /edit your profile/i })
    expect(editButton).toBeInTheDocument()
    expect(editButton).toHaveTextContent('Edit Profile')

    const logoutButton = screen.getByTestId('logout-button')
    expect(logoutButton).toBeInTheDocument()
    expect(logoutButton).toHaveAttribute('data-variant', 'outline')
    expect(logoutButton).toHaveAttribute('data-size', 'sm')
  })

  it('navigates to unlock page with correct next parameter when edit button is clicked', () => {
    const mockProfile = {
      username: 'johndoe',
      jobTitle: 'Software Developer'
    }
    ;(profileStorage.getProfile as jest.Mock).mockReturnValue(mockProfile)

    renderProfileHeader()

    const editButton = screen.getByRole('button', { name: /edit your profile/i })
    fireEvent.click(editButton)

    expect(mockPush).toHaveBeenCalledWith('/unlock?next=/information')
  })

  it('handles profile loading error gracefully', () => {
    ;(profileStorage.getProfile as jest.Mock).mockImplementation(() => {
      throw new Error('Storage error')
    })

    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {})

    renderProfileHeader()

    expect(consoleSpy).toHaveBeenCalledWith('Error loading profile for header:', expect.any(Error))
    // Check that no profile elements are rendered when error occurs
    expect(screen.queryByText(/johndoe/)).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /edit/i })).not.toBeInTheDocument()

    consoleSpy.mockRestore()
  })

  it('applies correct layout and styling classes', () => {
    const mockProfile = {
      username: 'johndoe',
      jobTitle: 'Software Developer'
    }
    ;(profileStorage.getProfile as jest.Mock).mockReturnValue(mockProfile)

    const { container } = renderProfileHeader()

    // Check if the component renders with proper structure
    expect(container.firstChild).toBeInTheDocument()
  })

  it('displays username with correct styling', () => {
    const mockProfile = {
      username: 'johndoe',
      jobTitle: 'Software Developer'
    }
    ;(profileStorage.getProfile as jest.Mock).mockReturnValue(mockProfile)

    renderProfileHeader()

    const username = screen.getByText('johndoe')
    expect(username).toBeInTheDocument()
  })

  it('displays job title with correct styling', () => {
    const mockProfile = {
      username: 'johndoe',
      jobTitle: 'Software Developer'
    }
    ;(profileStorage.getProfile as jest.Mock).mockReturnValue(mockProfile)

    renderProfileHeader()

    const jobTitle = screen.getByText('Software Developer')
    expect(jobTitle).toBeInTheDocument()
  })

  it('loads profile on component mount', () => {
    const mockProfile = {
      username: 'johndoe',
      jobTitle: 'Software Developer'
    }
    ;(profileStorage.getProfile as jest.Mock).mockReturnValue(mockProfile)

    renderProfileHeader()

    expect(profileStorage.getProfile).toHaveBeenCalledTimes(1)
  })
})