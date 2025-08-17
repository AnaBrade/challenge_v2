'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Box, Heading, Spinner, Text } from '@chakra-ui/react'
import { hasValidProfile } from '@/lib/profile-storage'
import { messages } from '@/messages'

export default function Home() {
  const router = useRouter()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    const hasProfile = hasValidProfile()

    if (hasProfile) {
      router.push('/information?page=1')
    } else {
      router.push('/unlock')
    }

    setIsChecking(false)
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
          {messages.states.loading}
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
        {messages.ui.redirecting}
      </Text>
    </Box>
  )
}
