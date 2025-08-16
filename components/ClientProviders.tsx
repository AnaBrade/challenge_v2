'use client'

import { ApolloProvider } from "@apollo/client"
import { Provider } from "@/components/ui/provider"
import { apolloClient } from "@/lib/apollo-client"

interface ClientProvidersProps {
  children: React.ReactNode
}

export function ClientProviders({ children }: ClientProvidersProps) {
  return (
    <ApolloProvider client={apolloClient}>
      <Provider>
        {children}
      </Provider>
    </ApolloProvider>
  )
}