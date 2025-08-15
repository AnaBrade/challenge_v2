import { getProfile, setProfile, removeProfile, hasValidProfile } from '@/lib/profile-storage'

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

describe('Profile Storage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('getProfile', () => {
    it('should return null when localStorage is empty', () => {
      localStorageMock.getItem.mockReturnValue(null)

      const result = getProfile()

      expect(result).toBeNull()
      expect(localStorageMock.getItem).toHaveBeenCalledWith('rick-morty-challenge-profile')
    })

    it('should return valid profile when localStorage contains valid data', () => {
      const mockProfile = { username: 'testuser', jobTitle: 'developer' }
      localStorageMock.getItem.mockReturnValue(JSON.stringify(mockProfile))

      const result = getProfile()

      expect(result).toEqual(mockProfile)
    })

    it('should trim whitespace from profile fields', () => {
      const mockProfile = { username: '  testuser  ', jobTitle: '  developer  ' }
      localStorageMock.getItem.mockReturnValue(JSON.stringify(mockProfile))

      const result = getProfile()

      expect(result).toEqual({
        username: 'testuser',
        jobTitle: 'developer'
      })
    })

    it('should return null for invalid profile data', () => {
      localStorageMock.getItem.mockReturnValue(JSON.stringify({ username: 'test' })) // missing jobTitle

      const result = getProfile()

      expect(result).toBeNull()
    })

    it('should return null for empty string fields', () => {
      localStorageMock.getItem.mockReturnValue(JSON.stringify({ username: '', jobTitle: 'dev' }))

      const result = getProfile()

      expect(result).toBeNull()
    })

    it('should handle JSON parse errors gracefully', () => {
      localStorageMock.getItem.mockReturnValue('invalid json')
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

      const result = getProfile()

      expect(result).toBeNull()
      expect(consoleSpy).toHaveBeenCalled()
      consoleSpy.mockRestore()
    })
  })

  describe('setProfile', () => {
    it('should save profile to localStorage', () => {
      const profile = { username: 'testuser', jobTitle: 'developer' }

      setProfile(profile)

      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'rick-morty-challenge-profile',
        JSON.stringify(profile)
      )
    })

    it('should trim whitespace before saving', () => {
      const profile = { username: '  testuser  ', jobTitle: '  developer  ' }

      setProfile(profile)

      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'rick-morty-challenge-profile',
        JSON.stringify({ username: 'testuser', jobTitle: 'developer' })
      )
    })

    it('should handle localStorage errors gracefully', () => {
      localStorageMock.setItem.mockImplementation(() => {
        throw new Error('Storage quota exceeded')
      })
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

      const profile = { username: 'testuser', jobTitle: 'developer' }
      expect(() => setProfile(profile)).not.toThrow()
      expect(consoleSpy).toHaveBeenCalled()
      consoleSpy.mockRestore()
    })
  })

  describe('removeProfile', () => {
    it('should remove profile from localStorage', () => {
      removeProfile()

      expect(localStorageMock.removeItem).toHaveBeenCalledWith('rick-morty-challenge-profile')
    })

    it('should handle localStorage errors gracefully', () => {
      localStorageMock.removeItem.mockImplementation(() => {
        throw new Error('Storage error')
      })
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

      expect(() => removeProfile()).not.toThrow()
      expect(consoleSpy).toHaveBeenCalled()
      consoleSpy.mockRestore()
    })
  })

  describe('hasValidProfile', () => {
    it('should return true when valid profile exists', () => {
      localStorageMock.getItem.mockReturnValue(JSON.stringify({
        username: 'testuser',
        jobTitle: 'developer'
      }))

      const result = hasValidProfile()

      expect(result).toBe(true)
    })

    it('should return false when no profile exists', () => {
      localStorageMock.getItem.mockReturnValue(null)

      const result = hasValidProfile()

      expect(result).toBe(false)
    })

    it('should return false when invalid profile exists', () => {
      localStorageMock.getItem.mockReturnValue(JSON.stringify({
        username: 'testuser'
        // missing jobTitle
      }))

      const result = hasValidProfile()

      expect(result).toBe(false)
    })
  })

  describe('Server-side rendering (SSR) cases', () => {
    const originalWindow = global.window

    beforeEach(() => {
      // Mock typeof window === 'undefined'
      delete (global as any).window
    })

    afterEach(() => {
      // Restore window object
      global.window = originalWindow
    })

    it('getProfile should return null when window is undefined', () => {
      const result = getProfile()
      expect(result).toBeNull()
    })

    it('setProfile should not throw when window is undefined', () => {
      const profile = { username: 'testuser', jobTitle: 'developer' }
      expect(() => setProfile(profile)).not.toThrow()
    })

    it('removeProfile should not throw when window is undefined', () => {
      expect(() => removeProfile()).not.toThrow()
    })

    it('hasValidProfile should return false when window is undefined', () => {
      const result = hasValidProfile()
      expect(result).toBe(false)
    })
  })
})