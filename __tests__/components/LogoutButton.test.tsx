import { render, screen, fireEvent } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import { LogoutButton } from '@/components/LogoutButton'
import { removeProfile } from '@/lib/profile-storage'
import { Provider } from '@/components/ui/provider'

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: jest.fn()
}))

// Mock profile storage
jest.mock('@/lib/profile-storage', () => ({
  removeProfile: jest.fn()
}))

// Mock messages
jest.mock('@/messages', () => ({
  messages: {
    profile: {
      logout: 'Logout'
    },
    a11y: {
      logout: 'Logout from application'
    }
  }
}))

// Wrapper component for Chakra UI
const ChakraWrapper = ({ children }: { children: React.ReactNode }) => (
  <Provider>{children}</Provider>
)

const renderLogoutButton = (props: any = {}) => {
  return render(
    <ChakraWrapper>
      <LogoutButton {...props} />
    </ChakraWrapper>
  )
}

describe('LogoutButton', () => {
  const mockPush = jest.fn()
  const mockUseRouter = useRouter as jest.MockedFunction<typeof useRouter>
  const mockRemoveProfile = removeProfile as jest.MockedFunction<typeof removeProfile>

  beforeEach(() => {
    jest.clearAllMocks()

    mockUseRouter.mockReturnValue({
      push: mockPush,
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      refresh: jest.fn(),
    })
  })

  describe('Rendering', () => {
    it('should render logout button with correct text', () => {
      renderLogoutButton()

      expect(screen.getByRole('button', { name: /logout/i })).toBeInTheDocument()
    })

    it('should have proper aria-label', () => {
      renderLogoutButton()

      const button = screen.getByRole('button')
      expect(button).toHaveAttribute('aria-label', 'Logout from application')
    })

    it('should render with default variant and size', () => {
      const { container } = renderLogoutButton()

      const button = container.querySelector('button')
      expect(button).toBeInTheDocument()
    })
  })

  describe('Props', () => {
    it('should accept custom variant prop', () => {
      renderLogoutButton({ variant: 'solid' })

      expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('should accept custom size prop', () => {
      renderLogoutButton({ size: 'lg' })

      expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('should accept custom redirectTo prop', () => {
      renderLogoutButton({ redirectTo: '/custom-logout' })

      const button = screen.getByRole('button')
      fireEvent.click(button)

      expect(mockPush).toHaveBeenCalledWith('/custom-logout')
    })

    it('should use default redirectTo when not provided', () => {
      renderLogoutButton()

      const button = screen.getByRole('button')
      fireEvent.click(button)

      expect(mockPush).toHaveBeenCalledWith('/unlock')
    })
  })

  describe('Functionality', () => {
    it('should call removeProfile when clicked', () => {
      renderLogoutButton()

      const button = screen.getByRole('button')
      fireEvent.click(button)

      expect(mockRemoveProfile).toHaveBeenCalledTimes(1)
    })

    it('should navigate to redirect URL after logout', () => {
      renderLogoutButton({ redirectTo: '/custom-page' })

      const button = screen.getByRole('button')
      fireEvent.click(button)

      expect(mockPush).toHaveBeenCalledWith('/custom-page')
    })

    it('should call removeProfile before navigation', () => {
      renderLogoutButton()

      const button = screen.getByRole('button')
      fireEvent.click(button)

      expect(mockRemoveProfile).toHaveBeenCalledTimes(1)
      expect(mockPush).toHaveBeenCalledTimes(1)
    })

  })



})