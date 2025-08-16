import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { CharacterModal } from '@/components/CharacterModal'
import { mockCharacter } from '@/lib/test-utils/apollo-mock'
import { Provider } from '@/components/ui/provider'

// Wrapper component for Chakra UI
const ChakraWrapper = ({ children }: { children: React.ReactNode }) => (
  <Provider>{children}</Provider>
)

const renderCharacterModal = (props: any) => {
  return render(
    <ChakraWrapper>
      <CharacterModal {...props} />
    </ChakraWrapper>
  )
}

describe('CharacterModal', () => {
  const mockOnClose = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Modal Display', () => {
    it('displays all character information when open', () => {
      renderCharacterModal({
        character: mockCharacter,
        isOpen: true,
        onClose: mockOnClose
      })

      // Check character name
      expect(screen.getByText(mockCharacter.name)).toBeInTheDocument()

      // Check character details
      expect(screen.getByText(mockCharacter.status)).toBeInTheDocument()
      expect(screen.getByText(mockCharacter.species)).toBeInTheDocument()
      expect(screen.getByText(mockCharacter.gender)).toBeInTheDocument()
      expect(screen.getByText(mockCharacter.origin.name)).toBeInTheDocument()
      expect(screen.getByText(mockCharacter.location.name)).toBeInTheDocument()
    })

    it('does not render when closed', () => {
      renderCharacterModal({
        character: mockCharacter,
        isOpen: false,
        onClose: mockOnClose
      })

      // With Chakra UI v3 Dialog and Portal, the content is not rendered when closed
      expect(screen.queryByText(mockCharacter.name)).not.toBeInTheDocument()
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    it('displays character image with proper alt text', () => {
      renderCharacterModal({
        character: mockCharacter,
        isOpen: true,
        onClose: mockOnClose
      })

      const image = screen.getByAltText(new RegExp(mockCharacter.name, 'i'))
      expect(image).toBeInTheDocument()
      expect(image).toHaveAttribute('src')
    })

    it('displays character status with colored badge', () => {
      renderCharacterModal({
        character: mockCharacter,
        isOpen: true,
        onClose: mockOnClose
      })

      // Check that status is displayed in a badge
      const statusBadge = screen.getByText(mockCharacter.status)
      expect(statusBadge).toBeInTheDocument()
      // The status text should be in a badge element - Chakra UI v3 badges have specific class
      expect(statusBadge.closest('.chakra-badge')).toBeInTheDocument()
    })

  })

  describe('Modal Interaction', () => {
    it('calls onClose when close button clicked', async () => {
      renderCharacterModal({
        character: mockCharacter,
        isOpen: true,
        onClose: mockOnClose
      })

      // The CloseButton has the aria-label from messages.a11y.closeModal
      const closeButton = screen.getByLabelText(/close modal/i)
      fireEvent.click(closeButton)

      await waitFor(() => {
        expect(mockOnClose).toHaveBeenCalledTimes(1)
      })
    })

    // Note: Escape key functionality is built into Chakra UI v3 Dialog
    // and difficult to test in jsdom environment. The functionality is
    // handled internally by the Dialog component.
  })
})