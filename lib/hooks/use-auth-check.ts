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
    const isAuthenticated = hasValidProfile()

    if (!isAuthenticated) {
      const redirectUrl = `${redirectTo}?next=${encodeURIComponent(pathname)}`
      router.replace(redirectUrl)
    }
  }, [router, pathname, redirectTo])

  // Return the current authentication status
  return hasValidProfile()
}