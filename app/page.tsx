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
        {messages.states.loading}
      </Text>
    </Box>
  )
}
