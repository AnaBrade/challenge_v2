'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { hasValidProfile } from '@/lib/profile-storage'

/**
 * Hook for protecting routes that require authentication.
 * Redirects to unlock page if user doesn't have a valid profile.
 * 
 * @param redirectTo - Custom redirect path (defaults to '/unlock')
 * @returns boolean indicating if user has valid profile
 */
export function useAuthCheck(redirectTo: string = '/unlock'): boolean {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    try {
      const isAuthenticated = hasValidProfile()

      if (!isAuthenticated) {
        const redirectUrl = `${redirectTo}?next=${encodeURIComponent(pathname)}`
        router.replace(redirectUrl)
      }
    } catch (error) {
      console.error('Error checking authentication:', error)
      // On error, treat as not authenticated and redirect
      const redirectUrl = `${redirectTo}?next=${encodeURIComponent(pathname)}`
      try {
        router.replace(redirectUrl)
      } catch (navigationError) {
        console.error('Error during authentication redirect:', navigationError)
      }
    }
  }, [router, pathname, redirectTo])

  // Return the current authentication status
  try {
    return hasValidProfile()
  } catch (error) {
    console.error('Error getting authentication status:', error)
    return false
  }
}