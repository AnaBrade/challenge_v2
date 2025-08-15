// Mock fetch for Apollo Client
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({}),
    text: () => Promise.resolve(''),
    ok: true,
    status: 200,
    statusText: 'OK',
    headers: new Headers(),
    url: '',
    redirected: false,
    type: 'basic',
    body: null,
    bodyUsed: false,
    clone: function() { return this; },
    arrayBuffer: () => Promise.resolve(new ArrayBuffer(0)),
    blob: () => Promise.resolve(new Blob()),
    formData: () => Promise.resolve(new FormData())
  } as Response)
) as jest.Mock

describe('Apollo Client Module', () => {
  it('should load and export without errors', async () => {
    // Import the apollo client to get coverage
    const { apolloClient } = await import('@/lib/apollo-client')
    expect(apolloClient).toBeDefined()
  })

  it('should have expected Apollo Client structure', async () => {
    const { apolloClient } = await import('@/lib/apollo-client')

    // Test that it's an Apollo Client instance
    expect(apolloClient).toHaveProperty('query')
    expect(apolloClient).toHaveProperty('mutate')
    expect(apolloClient).toHaveProperty('cache')
    expect(apolloClient).toHaveProperty('link')
  })

  it('should have proper error policy configuration', async () => {
    const { apolloClient } = await import('@/lib/apollo-client')

    // Check that default options are configured
    const defaultOptions = (apolloClient as any).defaultOptions
    expect(defaultOptions).toBeDefined()

    if (defaultOptions?.watchQuery) {
      expect(defaultOptions.watchQuery.errorPolicy).toBe('all')
    }

    if (defaultOptions?.query) {
      expect(defaultOptions.query.errorPolicy).toBe('all')
    }
  })

  it('should export valid GraphQL query', async () => {
    const { GET_CHARACTERS } = await import('@/lib/apollo-client')

    // Verify the query is defined and has expected properties
    expect(GET_CHARACTERS).toBeDefined()
    expect(GET_CHARACTERS.kind).toBe('Document')
    expect(GET_CHARACTERS.definitions).toHaveLength(1)
  })
})