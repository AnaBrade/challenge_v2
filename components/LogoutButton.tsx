'use client'

import { Button } from '@chakra-ui/react'
import { useRouter } from 'next/navigation'
import { removeProfile } from '@/lib/profile-storage'
import { messages } from '@/messages'

interface LogoutButtonProps {
  variant?: 'outline' | 'solid' | 'ghost' | 'plain'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  redirectTo?: string
}

/**
 * LogoutButton component that clears user profile and redirects to unlock page
 */
export function LogoutButton({ 
  variant = 'outline', 
  size = 'md',
  redirectTo = '/unlock'
}: LogoutButtonProps) {
  const router = useRouter()

  const handleLogout = () => {
    try {
      // Clear the user's profile from localStorage
      removeProfile()
    } catch (error) {
      console.error('Error removing profile during logout:', error)
      // Continue with logout even if profile removal fails
    }

    try {
      // Navigate to the redirect URL
      router.push(redirectTo)
    } catch (error) {
      console.error('Error navigating during logout:', error)
      // Could potentially show user feedback here
    }
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleLogout}
      aria-label={messages.a11y.logout}
    >
      {messages.profile.logout}
    </Button>
  )
}