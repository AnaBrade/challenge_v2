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

  it('redirects to information page when user has valid profile', async () => {
    ;(profileStorage.hasValidProfile as jest.Mock).mockReturnValue(true)

    renderHome()

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/information?page=1')
    })
  })

  it('redirects to unlock page when user has no valid profile', async () => {
    ;(profileStorage.hasValidProfile as jest.Mock).mockReturnValue(false)

    renderHome()

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/unlock')
    })
  })


})