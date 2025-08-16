import '@testing-library/jest-dom'

// Polyfill for structuredClone in Node.js < 17 with proper error handling
global.structuredClone = global.structuredClone || ((obj) => {
  if (obj === undefined || obj === null) {
    return obj
  }
  try {
    return JSON.parse(JSON.stringify(obj))
  } catch (error) {
    // Fallback for non-serializable objects
    if (typeof obj === 'object') {
      return { ...obj }
    }
    return obj
  }
})

// Mock environment variables for tests
process.env.NEXT_PUBLIC_CHALLENGE_VERSION = '3.5'

// Mock console.error to prevent test noise from security validations
const originalError = console.error
beforeEach(() => {
  console.error = jest.fn()
})
afterEach(() => {
  console.error = originalError
})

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
  })
)

// Mock matchMedia for Chakra UI and next-themes
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
})