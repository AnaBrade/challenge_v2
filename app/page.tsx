import { Suspense } from 'react'
import { Box, Heading, Spinner, Text } from '@chakra-ui/react'
import { messages } from '@/messages'
import AuthCheck from '@/components/AuthCheck'

// Server component that handles the home page
export default function Home() {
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

      <Suspense fallback={
        <>
          <Spinner size={{ base: "md", md: "lg" }} mb={4} />
          <Text textAlign="center" fontSize={{ base: "sm", md: "md" }}>
            {messages.states.loading}
          </Text>
        </>
      }>
        <AuthCheck />
      </Suspense>
    </Box>
  )
}
