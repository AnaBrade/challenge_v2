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

// Comprehensive sanitization to prevent XSS attacks
function sanitize(str: string): string {
  if (typeof str !== 'string') return ''

  // Remove all HTML tags and potentially dangerous characters
  const cleaned = str
    .trim()
    .replace(/[<>]/g, '') // Remove angle brackets
    .replace(/[&"']/g, (match) => {
      // HTML entity encode dangerous characters
      const entities: Record<string, string> = {
        '&': '&amp;',
        '"': '&quot;',
        "'": '&#x27;'
      }
      return entities[match] || match
    })
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/data:/gi, '') // Remove data: protocol
    .replace(/vbscript:/gi, '') // Remove vbscript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers like onclick=
    .substring(0, 50) // Limit length

  // Additional validation: only allow alphanumeric, spaces, and common punctuation
  const validPattern = /^[a-zA-Z0-9\s\-_.,!?@#$%^&*()+={}[\]:;"'|\\<>/]*$/
  if (!validPattern.test(cleaned)) {
    throw new Error('Profile contains invalid characters')
  }

  return cleaned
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
      } catch {
        // Silently fail cleanup - not critical
      }
      return null
    }

    return {
      username: sanitize(parsed.username),
      jobTitle: sanitize(parsed.jobTitle)
    }
  } catch {
    // Invalid JSON or other parsing error - remove corrupted data
    try {
      localStorage.removeItem(PROFILE_STORAGE_KEY)
    } catch {
      // Silently fail cleanup - not critical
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
    throw new Error(`Failed to save profile: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

export function removeProfile(): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem(PROFILE_STORAGE_KEY)
  } catch {
    // Silently fail - not critical for user experience
  }
}

export function hasValidProfile(): boolean {
  return getProfile() !== null
}