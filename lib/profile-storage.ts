export interface Profile {
  username: string
  jobTitle: string
}

const PROFILE_STORAGE_KEY = 'rick-morty-challenge-profile'

// Simple validation
function isValid(obj: unknown) {
  return (
    obj !== null &&
    typeof obj === 'object' &&
    'username' in obj &&
    'jobTitle' in obj &&
    typeof obj.username === 'string' && 
    typeof obj.jobTitle === 'string' &&
    !!obj.username.trim() &&
    !!obj.jobTitle.trim()
  )
}

// Simple sanitization
function sanitize(str: string): string {
  return str.trim().replace(/[<>]/g, '').substring(0, 50)
}

export function getProfile(): Profile | null {
  if (typeof window === 'undefined') return null

  try {
    const stored = localStorage.getItem(PROFILE_STORAGE_KEY)
    if (!stored) return null

    const parsed = JSON.parse(stored)

    if (!isValid(parsed)) {
      try {
        localStorage.removeItem(PROFILE_STORAGE_KEY)
      } catch (error) {
        console.error('Error removing profile from localStorage:', error)
      }
      return null
    }

    return {
      username: sanitize(parsed.username),
      jobTitle: sanitize(parsed.jobTitle)
    }
  } catch (error) {
    console.error('Error reading profile from localStorage:', error)
    try {
      localStorage.removeItem(PROFILE_STORAGE_KEY)
    } catch (error) {
        console.error('Error removing profile from localStorage:', error)
      }
    return null
  }
}

export function setProfile(profile: Profile): void {
  if (typeof window === 'undefined') return

  const cleaned = {
    username: sanitize(profile.username),
    jobTitle: sanitize(profile.jobTitle)
  }

  if (!isValid(cleaned)) {
    throw new Error('Profile fields cannot be empty')
  }

  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(cleaned))
  } catch (error) {
    console.error('Error saving profile to localStorage:', error)
    throw error
  }
}

export function removeProfile(): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem(PROFILE_STORAGE_KEY)
  } catch (error) {
    console.error('Error removing profile from localStorage:', error)
  }
}

export function hasValidProfile(): boolean {
  return getProfile() !== null
}