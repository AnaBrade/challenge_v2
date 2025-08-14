export interface Profile {
  username: string
  jobTitle: string
}

const PROFILE_STORAGE_KEY = 'rick-morty-challenge-profile'

export function getProfile(): Profile | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const stored = localStorage.getItem(PROFILE_STORAGE_KEY)
    if (!stored) {
      return null
    }

    const parsed = JSON.parse(stored)

    // Validate the profile has required fields
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      typeof parsed.username === 'string' &&
      typeof parsed.jobTitle === 'string' &&
      parsed.username.trim().length > 0 &&
      parsed.jobTitle.trim().length > 0
    ) {
      return {
        username: parsed.username.trim(),
        jobTitle: parsed.jobTitle.trim()
      }
    }

    return null
  } catch (error) {
    console.error('Error reading profile from localStorage:', error)
    return null
  }
}

export function setProfile(profile: Profile): void {
  if (typeof window === 'undefined') {
    return
  }

  try {
    const trimmedProfile = {
      username: profile.username.trim(),
      jobTitle: profile.jobTitle.trim()
    }

    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(trimmedProfile))
  } catch (error) {
    console.error('Error saving profile to localStorage:', error)
  }
}

export function removeProfile(): void {
  if (typeof window === 'undefined') {
    return
  }

  try {
    localStorage.removeItem(PROFILE_STORAGE_KEY)
  } catch (error) {
    console.error('Error removing profile from localStorage:', error)
  }
}

export function hasValidProfile(): boolean {
  return getProfile() !== null
}