'use client'

import { useLayoutEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Box, Heading, Spinner, Text } from '@chakra-ui/react'
import { hasValidProfile } from '@/lib/profile-storage'
import { messages } from '@/messages'

export default function Home() {
  const router = useRouter()

  useLayoutEffect(() => {
    try {
      const hasProfile = hasValidProfile()

      if (hasProfile) {
        router.push('/information')
      } else {
        router.push('/unlock')
      }
    } catch (error) {
      console.error('Error checking profile on home page:', error)
      // Default to unlock page if there's an error
      router.push('/unlock')
    }
  }, [router])

  // Show loading state while redirect is happening
  return (
    <Box 
      display="flex" 
      flexDirection="column" 
      alignItems="center" 
      justifyContent="center" 
      minHeight="100vh"
      p={8}
    >
      <Heading as="h1" size="lg" mb={4}>
        {messages.pages.home}
      </Heading>
      <Spinner size="lg" color="blue.500" mb={4} />
      <Text color="gray.600">
        {messages.states.loading}
      </Text>
    </Box>
  )
}
