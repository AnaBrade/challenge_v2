'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Box, Button, Heading, Text, VStack } from '@chakra-ui/react'
import { messages } from '@/messages'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const router = useRouter()

  useEffect(() => {
    // Log error to monitoring service in production
    console.error('Application error:', error)
  }, [error])

  const handleGoHome = () => {
    router.push('/')
  }

  return (
    <Box 
      display="flex" 
      flexDirection="column" 
      alignItems="center" 
      justifyContent="center" 
      minHeight="100vh"
      p={{ base: 4, md: 8 }}
      textAlign="center"
    >
      <VStack gap={6} maxW="md">
        <Heading 
          as="h1" 
          size={{ base: "lg", md: "xl" }}
          color="red.500"
        >
          {messages.errors.unexpectedError}
        </Heading>

        <Text fontSize={{ base: "md", md: "lg" }} color="gray.600">
          {messages.errors.unexpectedErrorDescription}
        </Text>

        {process.env.NODE_ENV === 'development' && (
          <Box 
            p={4} 
            bg="red.50" 
            borderRadius="md" 
            border="1px solid" 
            borderColor="red.200"
            maxW="full"
            overflow="auto"
          >
            <Text fontSize="sm" fontFamily="mono" color="red.800">
              {error.message}
            </Text>
          </Box>
        )}

        <VStack gap={3}>
          <Button 
            onClick={reset}
            colorScheme="blue" 
            size="lg"
          >
            {messages.ui.tryAgain}
          </Button>

          <Button 
            onClick={handleGoHome}
            variant="outline"
            size="md"
          >
            {messages.ui.goHome}
          </Button>
        </VStack>
      </VStack>
    </Box>
  )
}