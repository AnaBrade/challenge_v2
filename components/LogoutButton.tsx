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
    // Clear the user's profile from localStorage
    removeProfile()

    // Navigate to the redirect URL
    router.push(redirectTo)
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