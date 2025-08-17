'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Text } from '@chakra-ui/react'
import { hasValidProfile } from '@/lib/profile-storage'
import { messages } from '@/messages'

/**
 * Client component that handles authentication check and redirect
 * Separated from server component to enable localStorage access
 */
export default function AuthCheck() {
  const router = useRouter()

  useEffect(() => {
    // Check if user has a valid profile
    const hasProfile = hasValidProfile()

    if (hasProfile) {
      // Redirect to information page with default page 1
      router.push('/information?page=1')
    } else {
      // Redirect to profile creation page
      router.push('/unlock')
    }
  }, [router])

  // Show redirecting message while navigation happens
  return (
    <Text textAlign="center" fontSize={{ base: "sm", md: "md" }}>
      {messages.ui.redirecting}
    </Text>
  )
}