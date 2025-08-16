'use client'

import { useQuery } from '@apollo/client'
import { useRef, useEffect, useState } from 'react'
import { Grid, Box, Text, Button, Spinner, VStack } from '@chakra-ui/react'
import Image from 'next/image'
import { GET_CHARACTERS } from '@/lib/apollo-client'
import { Character, CharactersResponse, GetCharactersVariables } from '@/lib/types/graphql'
import { messages } from '@/messages'

interface CharacterGridProps {
  page: number
  onCharacterClick: (character: Character) => void
  onPaginationInfoChange?: (info: { pages: number }) => void
}

export function CharacterGrid({ page, onCharacterClick, onPaginationInfoChange }: CharacterGridProps) {
  const pages = useRef(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (pages.current && !isLoading && onPaginationInfoChange) {
          onPaginationInfoChange({ pages: pages.current })
        }
  }, [isLoading])

  const { loading, error, data, refetch } = useQuery<CharactersResponse, GetCharactersVariables>(
    GET_CHARACTERS,
    {
      variables: { page },
      onCompleted: (data) => {
        if (data?.characters?.info?.pages) {
          pages.current = data?.characters?.info?.pages
          setIsLoading(false)
        }
      }
    }
  )

  if (loading) {
    return (
      <VStack gap={4} py={8}>
        <Spinner size="lg" />
        <Text>{messages.states.loading}</Text>
      </VStack>
    )
  }

  if (error) {
    return (
      <VStack gap={4} py={8}>
        <Box
          p={4}
          borderRadius="md"
          borderWidth="1px"
          borderColor="red.300"
          bg="red.50"
          textAlign="center"
        >
          <Text color="red.600" fontWeight="medium">
            {messages.states.error}
          </Text>
        </Box>
        <Button onClick={() => refetch()} variant="outline">
          {messages.states.retry}
        </Button>
      </VStack>
    )
  }

  const characters = data?.characters?.results || []

  if (characters.length === 0) {
    return (
      <VStack gap={4} py={8}>
        <Text fontSize="lg" color="gray.500">
          {messages.states.noData}
        </Text>
      </VStack>
    )
  }

  return (
    <Grid
      templateColumns={{
        base: 'repeat(1, 1fr)',
        sm: 'repeat(2, 1fr)',
        md: 'repeat(3, 1fr)',
        lg: 'repeat(4, 1fr)'
      }}
      gap={6}
      role="grid"
      aria-label={messages.a11y.characterGrid}
    >
      {characters.map((character) => (
        <Box
          key={character.id}
          as="button"
          onClick={() => onCharacterClick(character)}
          p={4}
          borderRadius="lg"
          borderWidth="1px"
          borderColor="gray.200"
          _hover={{
            transform: 'translateY(-2px)',
            boxShadow: 'lg',
            borderColor: 'blue.300'
          }}
          _focus={{
            outline: 'none',
            boxShadow: 'outline',
            borderColor: 'blue.500'
          }}
          transition="all 0.2s"
          textAlign="left"
          w="full"
          aria-label={`${messages.a11y.characterCard} ${character.name}`}
        >
          <VStack gap={3} align="stretch">
            <Box
              position="relative"
              aspectRatio="1"
              borderRadius="md"
              overflow="hidden"
            >
              <Image
                src={character.image}
                alt={`${messages.a11y.characterImage} ${character.name}`}
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            </Box>

            <VStack gap={1} align="stretch">
              <Text
                fontWeight="bold"
                fontSize="lg"
                lineClamp={1}
                title={character.name}
              >
                {character.name}
              </Text>

              <Text
                fontSize="sm"
                color="gray.600"
                lineClamp={1}
              >
                {character.species}
              </Text>

              <Text
                fontSize="sm"
                color={
                  character.status === 'Alive' ? 'green.600' :
                  character.status === 'Dead' ? 'red.600' :
                  'gray.600'
                }
                fontWeight="medium"
              >
                {character.status}
              </Text>
            </VStack>
          </VStack>
        </Box>
      ))}
    </Grid>
  )
}