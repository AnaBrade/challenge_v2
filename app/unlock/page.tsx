'use client'

import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Box, Text } from '@chakra-ui/react'
import { ProfileForm } from '@/components/ProfileForm'
import { getProfile, setProfile, type Profile } from '@/lib/profile-storage'
import { messages } from '@/messages'

function UnlockPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [existingProfile, setExistingProfile] = useState<Profile | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    try {
      const profile = getProfile()
      setExistingProfile(profile)
    } catch (error) {
      console.error('Error loading profile:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const handleSubmit = async (profile: Profile) => {
    try {
      setProfile(profile)

      // Redirect to next URL or default to information page
      const nextUrl = searchParams.get('next')
      const targetUrl = nextUrl && nextUrl.startsWith('/') ? nextUrl : '/information'
      router.push(targetUrl)
    } catch (error) {
      console.error('Error saving profile:', error)
      // In a real app, you might show a toast or error message here
    }
  }

  if (isLoading) {
    return (
      <Box 
        p={{ base: 4, md: 8 }} 
        maxWidth="600px" 
        mx="auto" 
        textAlign="center"
        px={{ base: 4, sm: 6, md: 8 }}
      >
        <Text fontSize={{ base: "sm", md: "md" }}>{messages.states.loading}</Text>
      </Box>
    )
  }

  return (
    <Box 
      p={{ base: 4, md: 8 }} 
      maxWidth="600px" 
      mx="auto"
      px={{ base: 4, sm: 6, md: 8 }}
    >
      <ProfileForm 
        initialValues={existingProfile}
        onSubmit={handleSubmit}
      />
    </Box>
  )
}

export default function UnlockPage() {
  return (
    <Suspense fallback={
      <Box 
        p={{ base: 4, md: 8 }} 
        maxWidth="600px" 
        mx="auto" 
        textAlign="center"
        px={{ base: 4, sm: 6, md: 8 }}
      >
        <Text fontSize={{ base: "sm", md: "md" }}>{messages.states.loading}</Text>
      </Box>
    }>
      <UnlockPageContent />
    </Suspense>
  )
}