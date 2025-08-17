import { render } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import AuthCheck from '@/components/AuthCheck'
import { hasValidProfile } from '@/lib/profile-storage'
import { Provider } from '@/components/ui/provider'

// Mock dependencies
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}))

jest.mock('@/lib/profile-storage', () => ({
  hasValidProfile: jest.fn(),
}))

const mockPush = jest.fn()

beforeEach(() => {
  ;(useRouter as jest.Mock).mockReturnValue({
    push: mockPush,
  })
  jest.clearAllMocks()
})

const MockProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Provider>{children}</Provider>
)

describe('AuthCheck Component', () => {
  it('redirects to information page when user has valid profile', () => {
    ;(hasValidProfile as jest.Mock).mockReturnValue(true)

    render(
      <MockProvider>
        <AuthCheck />
      </MockProvider>
    )

    expect(mockPush).toHaveBeenCalledWith('/information?page=1')
  })

  it('redirects to unlock page when user has no valid profile', () => {
    ;(hasValidProfile as jest.Mock).mockReturnValue(false)

    render(
      <MockProvider>
        <AuthCheck />
      </MockProvider>
    )

    expect(mockPush).toHaveBeenCalledWith('/unlock')
  })

  it('calls hasValidProfile to check authentication status', () => {
    ;(hasValidProfile as jest.Mock).mockReturnValue(false)

    render(
      <MockProvider>
        <AuthCheck />
      </MockProvider>
    )

    expect(hasValidProfile).toHaveBeenCalledTimes(1)
  })
})