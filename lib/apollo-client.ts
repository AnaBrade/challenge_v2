import { ApolloClient, InMemoryCache, createHttpLink, gql } from '@apollo/client'

const httpLink = createHttpLink({
  uri: 'https://rickandmortyapi.com/graphql',
})

export const apolloClient = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          characters: {
            keyArgs: false,
            merge(existing, incoming) {
              return incoming
            },
          },
        },
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      errorPolicy: 'all',
    },
    query: {
      errorPolicy: 'all',
    },
  },
})

export const GET_CHARACTERS = gql`
  query GetCharacters($page: Int) {
    characters(page: $page) {
      info { count pages next prev }
      results { id name image status species type gender origin { name } location { name } }
    }
  }
`