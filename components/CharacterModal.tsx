'use client'

import {
  Badge,
  CloseButton,
  DataList,
  Dialog,
  Portal,
  VStack,
  Box
} from '@chakra-ui/react'
import Image from 'next/image'
import { Character } from '@/lib/types/graphql'
import { messages } from '@/messages'

interface CharacterModalProps {
  character: Character | null | undefined
  isOpen: boolean
  onClose: () => void
}

export function CharacterModal({ character, isOpen, onClose }: CharacterModalProps) {
  if (!character) {
    return null
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Alive':
        return 'green'
      case 'Dead':
        return 'red'
      default:
        return 'gray'
    }
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={(details) => {
      if (!details.open) {
        onClose()
      }
    }}>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content maxW={{ base: "90vw", md: "500px" }} maxH={{ base: "90vh", md: "80vh" }}>
            <Dialog.Header>
              <Dialog.Title>{character.name}</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body pb="8">
              <VStack gap={6} align="stretch">
                {/* Character Image */}
                <Box
                  position="relative"
                  aspectRatio="1"
                  borderRadius="md"
                  overflow="hidden"
                  maxW="200px"
                  mx="auto"
                >
                  <Image
                    src={character.image}
                    alt={`${messages.a11y.characterImage} ${character.name}`}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="200px"
                  />
                </Box>

                {/* Character Details */}
                <DataList.Root orientation="horizontal">
                  <DataList.Item>
                    <DataList.ItemLabel>{messages.character.status}</DataList.ItemLabel>
                    <DataList.ItemValue>
                      <Badge colorPalette={getStatusBadgeColor(character.status)}>
                        {character.status}
                      </Badge>
                    </DataList.ItemValue>
                  </DataList.Item>

                  <DataList.Item>
                    <DataList.ItemLabel>{messages.character.species}</DataList.ItemLabel>
                    <DataList.ItemValue>{character.species}</DataList.ItemValue>
                  </DataList.Item>

                  <DataList.Item>
                    <DataList.ItemLabel>{messages.character.type}</DataList.ItemLabel>
                    <DataList.ItemValue>
                      {character.type || messages.character.unknown}
                    </DataList.ItemValue>
                  </DataList.Item>

                  <DataList.Item>
                    <DataList.ItemLabel>{messages.character.gender}</DataList.ItemLabel>
                    <DataList.ItemValue>{character.gender}</DataList.ItemValue>
                  </DataList.Item>

                  <DataList.Item>
                    <DataList.ItemLabel>{messages.character.origin}</DataList.ItemLabel>
                    <DataList.ItemValue>
                      {character.origin?.name || messages.character.unknown}
                    </DataList.ItemValue>
                  </DataList.Item>

                  <DataList.Item>
                    <DataList.ItemLabel>{messages.character.location}</DataList.ItemLabel>
                    <DataList.ItemValue>
                      {character.location?.name || messages.character.unknown}
                    </DataList.ItemValue>
                  </DataList.Item>
                </DataList.Root>
              </VStack>
            </Dialog.Body>

            <Dialog.CloseTrigger asChild>
              <CloseButton 
                size="sm" 
                aria-label={messages.a11y.closeModal}
              />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}