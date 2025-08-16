'use client'

import { useState, Suspense, useCallback } from 'react'
import { Box, Heading, VStack } from '@chakra-ui/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuthCheck } from '@/lib/hooks/use-auth-check'
import { ProfileHeader } from '@/components/ProfileHeader'
import { CharacterGrid } from '@/components/CharacterGrid'
import { Pagination } from '@/components/Pagination'
import { CharacterModal } from '@/components/CharacterModal'
import { Character } from '@/lib/types/graphql'
import { messages } from '@/messages'

function InformationPageContent() {
  const isAuthorized = useAuthCheck()
  const router = useRouter()
  const searchParams = useSearchParams()

  // Get current page from URL, default to 1
  const currentPage = parseInt(searchParams.get('page') || '1', 10)

  // Modal state
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Pagination state
  const [totalPages, setTotalPages] = useState(1)

  const handleCharacterClick = useCallback((character: Character) => {
    setSelectedCharacter(character)
    setIsModalOpen(true)
  }, [])

  const handleModalClose = useCallback(() => {
    setIsModalOpen(false)
    setSelectedCharacter(null)
  }, [])

  const handlePaginationInfoChange = useCallback((info: { pages: number }) => {
    setTotalPages(info.pages)
  }, [])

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
        <Box fontSize={{ base: "sm", md: "md" }}>{messages.states.loading}</Box>
      </Box>
    )
  }

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString())
    if (page === 1) {
      params.delete('page')
    } else {
      params.set('page', page.toString())
    }

    const queryString = params.toString()
    const newUrl = queryString ? `/information?${queryString}` : '/information'
    router.replace(newUrl)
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
          mb={{ base: 6, md: 8 }}
        >
          {messages.pages.information}
        </Heading>

        <VStack gap={{ base: 6, md: 8 }} align="stretch">
          <CharacterGrid 
            page={currentPage}
            onCharacterClick={handleCharacterClick}
            onPaginationInfoChange={handlePaginationInfoChange}
          />

          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </VStack>
      </Box>

      <CharacterModal
        character={selectedCharacter}
        isOpen={isModalOpen}
        onClose={handleModalClose}
      />
    </>
  )
}

export default function InformationPage() {
  return (
    <Suspense fallback={
      <Box 
        p={{ base: 4, md: 8 }} 
        maxWidth="1200px" 
        mx="auto" 
        textAlign="center"
        px={{ base: 4, sm: 6, md: 8 }}
      >
        <Box fontSize={{ base: "sm", md: "md" }}>{messages.states.loading}</Box>
      </Box>
    }>
      <InformationPageContent />
    </Suspense>
  )
}