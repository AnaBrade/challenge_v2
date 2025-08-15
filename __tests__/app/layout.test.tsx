import { render } from '@testing-library/react'
import RootLayout, { metadata } from '@/app/layout'

// Mock the Provider and Footer components
jest.mock('@/components/ui/provider', () => ({
  Provider: ({ children }: { children: React.ReactNode }) => <div data-testid="provider">{children}</div>
}))

jest.mock('@/components/Footer', () => ({
  Footer: () => <footer data-testid="footer">Footer</footer>
}))

describe('RootLayout', () => {
  it('renders layout with correct structure', () => {
    const { getByTestId } = render(
      <RootLayout>
        <div data-testid="children">Test content</div>
      </RootLayout>
    )

    // Check Provider wrapper
    expect(getByTestId('provider')).toBeInTheDocument()

    // Check children are rendered
    expect(getByTestId('children')).toBeInTheDocument()

    // Check Footer is rendered
    expect(getByTestId('footer')).toBeInTheDocument()
  })

  it('renders children correctly', () => {
    const testContent = 'Test page content'
    const { getByText } = render(
      <RootLayout>
        <div>{testContent}</div>
      </RootLayout>
    )

    expect(getByText(testContent)).toBeInTheDocument()
  })

  describe('metadata', () => {
    it('has correct title', () => {
      expect(metadata.title).toBe('Rick & Morty Challenge')
    })

    it('has correct description', () => {
      expect(metadata.description).toBe('Next.js challenge with Rick & Morty GraphQL API')
    })
  })
})