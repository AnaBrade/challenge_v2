import { Box, Text } from '@chakra-ui/react'
import { messages } from '@/messages'

export function Footer() {
  const version = process.env.NEXT_PUBLIC_CHALLENGE_VERSION

  return (
    <Box 
      as="footer" 
      role="contentinfo" 
      p={{ base: 3, md: 4 }}
      position="fixed"
      bottom={0}
      left={0}
      right={0}
      bg="white"
      borderTop="1px solid"
      borderColor="gray.200"
      zIndex={10}
      _dark={{
        bg: "gray.800",
        borderColor: "gray.600"
      }}
    >
      <Text 
        textAlign="center" 
        fontSize={{ base: "xs", md: "sm" }}
        px={{ base: 2, md: 0 }}
      >
        {messages.footer.versionLabel} {version}
      </Text>
    </Box>
  )
}