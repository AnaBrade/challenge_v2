import { MockedProvider, MockedResponse } from '@apollo/client/testing'
import { Provider } from '@/components/ui/provider'
import { Character } from '@/lib/types/graphql'

export const ChakraWrapper = ({ children }: { children: React.ReactNode }) => (
  <Provider>{children}</Provider>
)
ChakraWrapper.displayName = 'ChakraWrapper'

export const createMockProvider = (mocks: MockedResponse[]) => {
  const MockProvider = ({ children }: { children: React.ReactNode }) => (
    <MockedProvider mocks={mocks} addTypename={false}>
      <ChakraWrapper>{children}</ChakraWrapper>
    </MockedProvider>
  )
  MockProvider.displayName = 'MockProvider'
  return MockProvider
}

export const mockCharacter: Character = {
  id: '1',
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  origin: {
    name: 'Earth (C-137)'
  },
  location: {
    name: 'Citadel of Ricks'
  }
}

export const mockCharacter2: Character = {
  id: '2',
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  origin: {
    name: 'unknown'
  },
  location: {
    name: 'Citadel of Ricks'
  }
}

export const mockCharactersResponse = {
  characters: {
    info: {
      count: 826,
      pages: 42,
      next: 2,
      prev: null
    },
    results: [mockCharacter, mockCharacter2]
  }
}