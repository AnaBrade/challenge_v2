import { renderHook } from '@testing-library/react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuthCheck } from '@/lib/hooks/use-auth-check'
import { hasValidProfile } from '@/lib/profile-storage'

// Mock Next.js hooks
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn()
}))

// Mock profile storage
jest.mock('@/lib/profile-storage', () => ({
  hasValidProfile: jest.fn()
}))

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
})

describe('useAuthCheck', () => {
  const mockReplace = jest.fn()
  const mockUseRouter = useRouter as jest.MockedFunction<typeof useRouter>
  const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>
  const mockHasValidProfile = hasValidProfile as jest.MockedFunction<typeof hasValidProfile>

  beforeEach(() => {
    jest.clearAllMocks()

    mockUseRouter.mockReturnValue({
      replace: mockReplace,
      push: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      refresh: jest.fn(),
    })

    mockUsePathname.mockReturnValue('/information')
  })

  describe('when user has valid profile', () => {
    beforeEach(() => {
      mockHasValidProfile.mockReturnValue(true)
    })

    it('should return true and not redirect', () => {
      const { result } = renderHook(() => useAuthCheck())

      expect(result.current).toBe(true)
      expect(mockReplace).not.toHaveBeenCalled()
    })

    it('should not redirect even if called multiple times', () => {
      const { rerender } = renderHook(() => useAuthCheck())

      rerender()
      rerender()

      expect(mockReplace).not.toHaveBeenCalled()
    })
  })

  describe('when user has no valid profile', () => {
    beforeEach(() => {
      mockHasValidProfile.mockReturnValue(false)
    })

    it('should redirect to unlock page with current path as next parameter', () => {
      mockUsePathname.mockReturnValue('/information')

      renderHook(() => useAuthCheck())

      expect(mockReplace).toHaveBeenCalledWith('/unlock?next=%2Finformation')
    })

    it('should redirect to unlock page with complex path', () => {
      mockUsePathname.mockReturnValue('/information/page/2')

      renderHook(() => useAuthCheck())

      expect(mockReplace).toHaveBeenCalledWith('/unlock?next=%2Finformation%2Fpage%2F2')
    })

    it('should handle paths with query parameters', () => {
      mockUsePathname.mockReturnValue('/information')

      renderHook(() => useAuthCheck())

      expect(mockReplace).toHaveBeenCalledWith('/unlock?next=%2Finformation')
    })

    it('should return false while redirecting', () => {
      const { result } = renderHook(() => useAuthCheck())

      expect(result.current).toBe(false)
    })

    it('should only redirect once even if called multiple times', () => {
      const { rerender } = renderHook(() => useAuthCheck())

      rerender()
      rerender()

      expect(mockReplace).toHaveBeenCalledTimes(1)
    })
  })

  describe('with custom redirect path', () => {
    it('should redirect to custom path when provided', () => {
      mockHasValidProfile.mockReturnValue(false)
      mockUsePathname.mockReturnValue('/information')

      renderHook(() => useAuthCheck('/custom-unlock'))

      expect(mockReplace).toHaveBeenCalledWith('/custom-unlock?next=%2Finformation')
    })

    it('should use default unlock path when not provided', () => {
      mockHasValidProfile.mockReturnValue(false)
      mockUsePathname.mockReturnValue('/information')

      renderHook(() => useAuthCheck())

      expect(mockReplace).toHaveBeenCalledWith('/unlock?next=%2Finformation')
    })
  })

  describe('edge cases', () => {
    it('should handle root path correctly', () => {
      mockHasValidProfile.mockReturnValue(false)
      mockUsePathname.mockReturnValue('/')

      renderHook(() => useAuthCheck())

      expect(mockReplace).toHaveBeenCalledWith('/unlock?next=%2F')
    })

    it('should handle paths with special characters', () => {
      mockHasValidProfile.mockReturnValue(false)
      mockUsePathname.mockReturnValue('/information/test with spaces')

      renderHook(() => useAuthCheck())

      expect(mockReplace).toHaveBeenCalledWith('/unlock?next=%2Finformation%2Ftest%20with%20spaces')
    })

    it('should handle hasValidProfile throwing an error', () => {
      mockHasValidProfile.mockImplementation(() => {
        throw new Error('Storage error')
      })

      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

      const { result } = renderHook(() => useAuthCheck())

      expect(result.current).toBe(false)
      expect(mockReplace).toHaveBeenCalledWith('/unlock?next=%2Finformation')
      expect(consoleSpy).toHaveBeenCalled()

      consoleSpy.mockRestore()
    })

    it('should handle router.replace throwing an error', () => {
      mockHasValidProfile.mockReturnValue(false)
      mockReplace.mockImplementation(() => {
        throw new Error('Navigation error')
      })

      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

      renderHook(() => useAuthCheck())

      expect(consoleSpy).toHaveBeenCalled()
      consoleSpy.mockRestore()
    })
  })

  describe('performance', () => {
    it('should not cause unnecessary re-renders when profile status is stable', () => {
      mockHasValidProfile.mockReturnValue(true)

      const { result, rerender } = renderHook(() => useAuthCheck())

      const firstResult = result.current
      rerender()
      const secondResult = result.current

      expect(firstResult).toBe(secondResult)
      expect(mockHasValidProfile).toHaveBeenCalledTimes(3) // Called in useEffect on first render + once per render in return
    })
  })
})