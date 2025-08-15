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
  it('should export valid GraphQL query with proper structure', async () => {
    const { GET_CHARACTERS } = await import('@/lib/apollo-client')

    // Verify the query is defined and has expected properties
    expect(GET_CHARACTERS).toBeDefined()
    expect(GET_CHARACTERS.kind).toBe('Document')
    expect(GET_CHARACTERS.definitions).toHaveLength(1)

    // Check that it contains the expected fields
    const definition = GET_CHARACTERS.definitions[0] as any
    expect(definition.kind).toBe('OperationDefinition')
    expect(definition.operation).toBe('query')
  })
})