import { render, screen } from '@testing-library/react'
import { Footer } from '@/components/Footer'
import { Provider } from '@/components/ui/provider'

const renderFooter = () => {
  return render(
    <Provider>
      <Footer />
    </Provider>
  )
}

describe('Footer', () => {
  it('renders footer component', () => {
    renderFooter()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('displays challenge version from environment variable', () => {
    renderFooter()
    expect(screen.getByText(/Challenge Version:/)).toBeInTheDocument()
    expect(screen.getByText(/3.5/)).toBeInTheDocument()
  })
})