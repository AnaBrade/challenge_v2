'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Box, Heading, Spinner, Text } from '@chakra-ui/react'
import { hasValidProfile } from '@/lib/profile-storage'
import { messages } from '@/messages'

export default function Home() {
  const router = useRouter()
  const [isChecking, setIsChecking] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Use setTimeout to ensure this runs after hydration
    const checkAuth = async () => {
      try {
        // Small delay to prevent hydration mismatch
        await new Promise(resolve => setTimeout(resolve, 0))

        const hasProfile = hasValidProfile()

        if (hasProfile) {
          router.push('/information')
        } else {
          router.push('/unlock')
        }
      } catch (error) {
        console.error('Error checking profile on home page:', error)
        setError('Unable to check profile status')
        // Default to unlock page if there's an error
        router.push('/unlock')
      } finally {
        setIsChecking(false)
      }
    }

    checkAuth()
  }, [router])

  // Show loading state while checking authentication
  if (isChecking) {
    return (
      <Box 
        display="flex" 
        flexDirection="column" 
        alignItems="center" 
        justifyContent="center" 
        minHeight="100vh"
        p={{ base: 4, md: 8 }}
        px={{ base: 4, sm: 6, md: 8 }}
      >
        <Heading 
          as="h1" 
          size={{ base: "md", md: "lg" }} 
          mb={4}
          textAlign="center"
        >
          {messages.pages.home}
        </Heading>
        <Spinner size={{ base: "md", md: "lg" }} mb={4} />
        <Text textAlign="center" fontSize={{ base: "sm", md: "md" }}>
          {error || messages.states.loading}
        </Text>
      </Box>
    )
  }

  // This should rarely be seen as redirect happens in useEffect
  return (
    <Box 
      display="flex" 
      flexDirection="column" 
      alignItems="center" 
      justifyContent="center" 
      minHeight="100vh"
      p={{ base: 4, md: 8 }}
      px={{ base: 4, sm: 6, md: 8 }}
    >
      <Text textAlign="center" fontSize={{ base: "sm", md: "md" }}>
        Redirecting...
      </Text>
    </Box>
  )
}
