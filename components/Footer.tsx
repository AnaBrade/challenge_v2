import { Box, Text } from '@chakra-ui/react'
import { messages } from '@/messages'

export function Footer() {
  const version = process.env.NEXT_PUBLIC_CHALLENGE_VERSION

  return (
    <Box as="footer" role="contentinfo" p={4}>
      <Text textAlign="center" fontSize="sm">
        {messages.footer.versionLabel} {version}
      </Text>
    </Box>
  )
}