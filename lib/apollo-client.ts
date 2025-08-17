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
              merge(_existing, incoming) {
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