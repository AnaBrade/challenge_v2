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
      <Box p={8} maxWidth="1200px" mx="auto" textAlign="center">
        <Text>{messages.states.loading}</Text>
      </Box>
    )
  }

  return (
    <>
      <ProfileHeader />
      <Box p={8} maxWidth="1200px" mx="auto">
        <Heading as="h1" size="xl" mb={4}>
          {messages.pages.information}
        </Heading>
        <Text color="gray.600" mb={6}>
          Character grid will be added in Phase 6
        </Text>
        <Text fontSize="sm" color="gray.500">
          This page will contain the CharacterGrid, Pagination, and CharacterModal components.
        </Text>
      </Box>
    </>
  )
}