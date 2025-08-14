'use client'

import { Box, Flex, Text, Button, Spacer } from '@chakra-ui/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { getProfile, type Profile } from '@/lib/profile-storage'
import { LogoutButton } from './LogoutButton'
import { messages } from '@/messages'

/**
 * ProfileHeader component that displays current user profile with edit and logout options
 */
export function ProfileHeader() {
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)

  useEffect(() => {
    try {
      const currentProfile = getProfile()
      setProfile(currentProfile)
    } catch (error) {
      console.error('Error loading profile for header:', error)
    }
  }, [])

  const handleEditProfile = () => {
    router.push('/unlock?next=/information')
  }

  if (!profile) {
    return null
  }

  return (
    <Box p={4} borderBottom="1px" borderColor="gray.200" bg="gray.50">
      <Flex align="center" maxWidth="1200px" mx="auto">
        <Box>
          <Text fontWeight="semibold" fontSize="md">
            {profile.username}
          </Text>
          <Text fontSize="sm" color="gray.600">
            {profile.jobTitle}
          </Text>
        </Box>
        <Spacer />
        <Flex gap={3}>
          <Button
            variant="outline"
            size="sm"
            onClick={handleEditProfile}
            aria-label={messages.a11y.editProfile}
          >
            {messages.profile.edit}
          </Button>
          <LogoutButton variant="outline" size="sm" />
        </Flex>
      </Flex>
    </Box>
  )
}