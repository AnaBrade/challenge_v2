import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { ProfileForm } from '@/components/ProfileForm'
import { Profile } from '@/lib/profile-storage'
import { Provider } from '@/components/ui/provider'

// Wrapper component for Chakra UI
const ChakraWrapper = ({ children }: { children: React.ReactNode }) => (
  <Provider>{children}</Provider>
)

const renderProfileForm = (props: any) => {
  return render(
    <ChakraWrapper>
      <ProfileForm {...props} />
    </ChakraWrapper>
  )
}

describe('ProfileForm', () => {
  const mockOnSubmit = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Rendering', () => {
    it('should render username and job title input fields', () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      expect(screen.getByLabelText(/username/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/job title/i)).toBeInTheDocument()
    })

    it('should render submit button', () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      expect(screen.getByRole('button', { name: /save profile/i })).toBeInTheDocument()
    })

    it('should show create profile title by default', () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      expect(screen.getByText(/create your profile/i)).toBeInTheDocument()
    })

    it('should show edit profile title when initialValues provided', () => {
      const initialValues: Profile = {
        username: 'testuser',
        jobTitle: 'developer'
      }

      renderProfileForm({ 
        onSubmit: mockOnSubmit,
        initialValues 
      })

      expect(screen.getByText(/edit your profile/i)).toBeInTheDocument()
    })
  })

  describe('Initial Values', () => {
    it('should populate fields with initial values in edit mode', () => {
      const initialValues: Profile = {
        username: 'testuser',
        jobTitle: 'senior developer'
      }

      renderProfileForm({ 
        onSubmit: mockOnSubmit,
        initialValues 
      })

      expect(screen.getByDisplayValue('testuser')).toBeInTheDocument()
      expect(screen.getByDisplayValue('senior developer')).toBeInTheDocument()
    })

    it('should have empty fields when no initial values provided', () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      const usernameInput = screen.getByLabelText(/username/i) as HTMLInputElement
      const jobTitleInput = screen.getByLabelText(/job title/i) as HTMLInputElement

      expect(usernameInput.value).toBe('')
      expect(jobTitleInput.value).toBe('')
    })
  })

  describe('Validation', () => {
    it('should show required error when username is empty and field loses focus', async () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      const usernameInput = screen.getByLabelText(/username/i)
      fireEvent.focus(usernameInput)
      fireEvent.blur(usernameInput)

      await waitFor(() => {
        expect(screen.getByText(/username is required/i)).toBeInTheDocument()
      })
    })

    it('should show required error when job title is empty and field loses focus', async () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      const jobTitleInput = screen.getByLabelText(/job title/i)
      fireEvent.focus(jobTitleInput)
      fireEvent.blur(jobTitleInput)

      await waitFor(() => {
        expect(screen.getByText(/job title is required/i)).toBeInTheDocument()
      })
    })

    it('should show min length error for username less than 3 characters', async () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      const usernameInput = screen.getByLabelText(/username/i)
      fireEvent.change(usernameInput, { target: { value: 'ab' } })
      fireEvent.blur(usernameInput)

      await waitFor(() => {
        expect(screen.getByText(/must be at least 3 characters/i)).toBeInTheDocument()
      })
    })

    it('should show max length error for username more than 30 characters', async () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      const longUsername = 'a'.repeat(31)
      const usernameInput = screen.getByLabelText(/username/i)
      fireEvent.change(usernameInput, { target: { value: longUsername } })
      fireEvent.blur(usernameInput)

      await waitFor(() => {
        expect(screen.getByText(/must be no more than 30 characters/i)).toBeInTheDocument()
      })
    })

    it('should show min length error for job title less than 3 characters', async () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      const jobTitleInput = screen.getByLabelText(/job title/i)
      fireEvent.change(jobTitleInput, { target: { value: 'ab' } })
      fireEvent.blur(jobTitleInput)

      await waitFor(() => {
        expect(screen.getByText(/must be at least 3 characters/i)).toBeInTheDocument()
      })
    })

    it('should clear validation errors when valid input is entered', async () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      const usernameInput = screen.getByLabelText(/username/i)

      // Enter invalid input
      fireEvent.change(usernameInput, { target: { value: 'ab' } })
      fireEvent.blur(usernameInput)

      await waitFor(() => {
        expect(screen.getByText(/must be at least 3 characters/i)).toBeInTheDocument()
      })

      // Enter valid input
      fireEvent.change(usernameInput, { target: { value: 'validuser' } })
      fireEvent.blur(usernameInput)

      await waitFor(() => {
        expect(screen.queryByText(/must be at least 3 characters/i)).not.toBeInTheDocument()
      })
    })

    it('should trim whitespace from inputs during validation', async () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      const usernameInput = screen.getByLabelText(/username/i)
      fireEvent.change(usernameInput, { target: { value: '  ab  ' } }) // 2 chars after trim
      fireEvent.blur(usernameInput)

      await waitFor(() => {
        expect(screen.getByText(/must be at least 3 characters/i)).toBeInTheDocument()
      })
    })
  })

  describe('Form Submission', () => {
    it('should call onSubmit with valid form data', async () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      const usernameInput = screen.getByLabelText(/username/i)
      const jobTitleInput = screen.getByLabelText(/job title/i)
      const submitButton = screen.getByRole('button', { name: /save profile/i })

      fireEvent.change(usernameInput, { target: { value: 'testuser' } })
      fireEvent.change(jobTitleInput, { target: { value: 'developer' } })
      fireEvent.click(submitButton)

      await waitFor(() => {
        expect(mockOnSubmit).toHaveBeenCalledWith({
          username: 'testuser',
          jobTitle: 'developer'
        })
      })
    })

    it('should trim whitespace before submitting', async () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      const usernameInput = screen.getByLabelText(/username/i)
      const jobTitleInput = screen.getByLabelText(/job title/i)
      const submitButton = screen.getByRole('button', { name: /save profile/i })

      fireEvent.change(usernameInput, { target: { value: '  testuser  ' } })
      fireEvent.change(jobTitleInput, { target: { value: '  developer  ' } })
      fireEvent.click(submitButton)

      await waitFor(() => {
        expect(mockOnSubmit).toHaveBeenCalledWith({
          username: 'testuser',
          jobTitle: 'developer'
        })
      })
    })

    it('should not submit when form has validation errors', async () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      const usernameInput = screen.getByLabelText(/username/i)
      const submitButton = screen.getByRole('button', { name: /save profile/i })

      fireEvent.change(usernameInput, { target: { value: 'ab' } }) // Invalid: too short
      fireEvent.click(submitButton)

      await waitFor(() => {
        expect(mockOnSubmit).not.toHaveBeenCalled()
        expect(screen.getByText(/must be at least 3 characters/i)).toBeInTheDocument()
      })
    })

    it('should show all validation errors on submit attempt with empty form', async () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      const submitButton = screen.getByRole('button', { name: /save profile/i })
      fireEvent.click(submitButton)

      await waitFor(() => {
        expect(screen.getByText(/username is required/i)).toBeInTheDocument()
        expect(screen.getByText(/job title is required/i)).toBeInTheDocument()
        expect(mockOnSubmit).not.toHaveBeenCalled()
      })
    })

    it('should disable submit button while submitting', async () => {
      const slowOnSubmit = jest.fn(() => new Promise(resolve => setTimeout(resolve, 100)))
      renderProfileForm({ onSubmit: slowOnSubmit })

      const usernameInput = screen.getByLabelText(/username/i)
      const jobTitleInput = screen.getByLabelText(/job title/i)
      const submitButton = screen.getByRole('button', { name: /save profile/i })

      fireEvent.change(usernameInput, { target: { value: 'testuser' } })
      fireEvent.change(jobTitleInput, { target: { value: 'developer' } })
      fireEvent.click(submitButton)

      expect(submitButton).toBeDisabled()

      await waitFor(() => {
        expect(submitButton).not.toBeDisabled()
      })
    })
  })

  describe('Accessibility', () => {
    it('should have proper aria labels', () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      expect(screen.getByRole('form')).toHaveAttribute('aria-label', 'User profile form')
    })

    it('should associate error messages with form fields', async () => {
      renderProfileForm({ onSubmit: mockOnSubmit })

      const usernameInput = screen.getByLabelText(/username/i)
      fireEvent.focus(usernameInput)
      fireEvent.blur(usernameInput)

      await waitFor(() => {
        const errorMessage = screen.getByText(/username is required/i)
        expect(usernameInput).toHaveAttribute('aria-describedby', errorMessage.id)
      })
    })
  })
})