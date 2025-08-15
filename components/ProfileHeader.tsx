'use client'

import { Box, Flex, Text, Button } from '@chakra-ui/react'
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
    <Box p={{ base: 3, md: 4 }} borderBottom="1px">
      <Flex 
        align={{ base: "flex-start", sm: "center" }} 
        direction={{ base: "column", sm: "row" }}
        gap={{ base: 3, sm: 0 }}
        maxWidth="1200px" 
        mx="auto"
      >
        <Box flex="1" minW={0}>
          <Text 
            fontWeight="semibold" 
            fontSize={{ base: "sm", md: "md" }}
            truncate
          >
            {profile.username}
          </Text>
          <Text 
            fontSize={{ base: "xs", md: "sm" }}
            color="gray.600"
            _dark={{ color: "gray.400" }}
            truncate
          >
            {profile.jobTitle}
          </Text>
        </Box>
        <Flex 
          gap={{ base: 2, md: 3 }}
          direction={{ base: "row", sm: "row" }}
          align="center"
          w={{ base: "full", sm: "auto" }}
          justify={{ base: "flex-end", sm: "flex-end" }}
        >
          <Button
            variant="outline"
            size="sm"
            onClick={handleEditProfile}
            aria-label={messages.a11y.editProfile}
            flexShrink={0}
          >
            {messages.profile.edit}
          </Button>
          <LogoutButton variant="outline" size="sm" />
        </Flex>
      </Flex>
    </Box>
  )
}