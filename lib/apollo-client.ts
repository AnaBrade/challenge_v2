import { ApolloClient, InMemoryCache, createHttpLink, gql } from '@apollo/client'

const httpLink = createHttpLink({
  uri: 'https://rickandmortyapi.com/graphql',
})

// Handle ApolloClient in SSR mode
function createApolloClient() {
  return new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache({
      typePolicies: {
        Query: {
          fields: {
            characters: {
              // Include page in cache key to distinguish between different pages
              keyArgs: ['page'],
              merge(existing, incoming, { args }) {
                // For paginated data, we store each page separately
                // This allows proper caching while maintaining page-specific data
                if (!existing || !args?.page) {
                  return incoming
                }

                // If we have existing data for this page, merge intelligently
                if (existing.info && incoming.info) {
                  return {
                    ...incoming,
                    info: {
                      ...existing.info,
                      ...incoming.info,
                    },
                    // For results, prefer incoming data (fresh from server)
                    results: incoming.results || existing.results || [],
                  }
                }

                return incoming
              },
            },
          },
        },
        Character: {
          // Cache characters by ID for efficient lookups
          keyFields: ['id'],
        },
      },
    }),
    ssrMode: typeof window === 'undefined',
  })
}

export const apolloClient = createApolloClient()

// Query for character list - includes all fields needed for both grid and modal
export const GET_CHARACTERS = gql`
  query GetCharacters($page: Int) {
    characters(page: $page) {
      info { 
        count 
        pages 
        next 
        prev 
      }
      results { 
        id 
        name 
        image 
        status 
        species
        type
        gender
        origin { 
          name 
        }
        location { 
          name 
        }
      }
    }
  }
`