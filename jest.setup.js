import '@testing-library/jest-dom'

// Polyfill for structuredClone in Node.js < 17
global.structuredClone = global.structuredClone || ((obj) => JSON.parse(JSON.stringify(obj)))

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