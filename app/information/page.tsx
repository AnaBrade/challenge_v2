'use client'

import { Box, Heading, Text } from '@chakra-ui/react'
import { useAuthCheck } from '@/lib/hooks/use-auth-check'
import { ProfileHeader } from '@/components/ProfileHeader'
import { messages } from '@/messages'

export default function InformationPage() {
  const isAuthorized = useAuthCheck()

  // Show loading state while checking authorization
  if (!isAuthorized) {
    return (
      <Box 
        p={{ base: 4, md: 8 }} 
        maxWidth="1200px" 
        mx="auto" 
        textAlign="center"
        px={{ base: 4, sm: 6, md: 8 }}
      >
        <Text fontSize={{ base: "sm", md: "md" }}>{messages.states.loading}</Text>
      </Box>
    )
  }

  return (
    <>
      <ProfileHeader />
      <Box 
        p={{ base: 4, md: 8 }} 
        maxWidth="1200px" 
        mx="auto"
        px={{ base: 4, sm: 6, md: 8 }}
      >
        <Heading 
          as="h1" 
          size={{ base: "lg", md: "xl" }} 
          mb={{ base: 3, md: 4 }}
        >
          {messages.pages.information}
        </Heading>
        <Text mb={{ base: 4, md: 6 }} fontSize={{ base: "sm", md: "md" }}>
          Character grid will be added in Phase 6
        </Text>
        <Text fontSize={{ base: "xs", md: "sm" }} color="gray.600" _dark={{ color: "gray.400" }}>
          This page will contain the CharacterGrid, Pagination, and CharacterModal components.
        </Text>
      </Box>
    </>
  )
}