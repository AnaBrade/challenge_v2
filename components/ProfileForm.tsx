'use client'

import { useState, FormEvent } from 'react'
import {
  Box,
  Button,
  Heading,
  VStack,
  Field,
  Input
} from '@chakra-ui/react'
import { Profile } from '@/lib/profile-storage'
import { messages } from '@/messages'

interface ProfileFormProps {
  initialValues?: Profile | null
  onSubmit: (profile: Profile) => void
}

interface FormData {
  username: string
  jobTitle: string
}

interface FormErrors {
  username: string | null
  jobTitle: string | null
}

export function ProfileForm({ initialValues, onSubmit }: ProfileFormProps) {
  const isEditMode = Boolean(initialValues)

  const [formData, setFormData] = useState<FormData>({
    username: initialValues?.username || '',
    jobTitle: initialValues?.jobTitle || ''
  })

  const [errors, setErrors] = useState<FormErrors>({
    username: null,
    jobTitle: null
  })

  const [touched, setTouched] = useState({
    username: false,
    jobTitle: false
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateField = (name: keyof FormData, value: string): string | null => {
    const trimmedValue = value.trim()

    if (!trimmedValue) {
      return name === 'username' ? messages.profile.usernameRequired : messages.profile.jobTitleRequired
    }

    if (trimmedValue.length < 3) {
      return messages.profile.minLength
    }

    if (trimmedValue.length > 30) {
      return messages.profile.maxLength
    }

    return null
  }

  const handleInputChange = (name: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }))

    // Clear error when user starts typing
    if (touched[name]) {
      const error = validateField(name, value)
      setErrors(prev => ({ ...prev, [name]: error }))
    }
  }

  const handleBlur = (name: keyof FormData) => {
    setTouched(prev => ({ ...prev, [name]: true }))
    const error = validateField(name, formData[name])
    setErrors(prev => ({ ...prev, [name]: error }))
  }

  const validateForm = (): boolean => {
    const usernameError = validateField('username', formData.username)
    const jobTitleError = validateField('jobTitle', formData.jobTitle)

    setErrors({
      username: usernameError,
      jobTitle: jobTitleError
    })

    setTouched({
      username: true,
      jobTitle: true
    })

    return !usernameError && !jobTitleError
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      const profileData: Profile = {
        username: formData.username.trim(),
        jobTitle: formData.jobTitle.trim()
      }

      await onSubmit(profileData)
    } catch (error) {
      console.error('Form submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Box 
      maxWidth={{ base: "100%", sm: "400px" }} 
      mx="auto" 
      p={{ base: 4, md: 6 }}
      w="full"
    >
      <Heading 
        as="h1" 
        size={{ base: "md", md: "lg" }} 
        mb={{ base: 4, md: 6 }} 
        textAlign="center"
      >
        {isEditMode ? messages.pages.unlockEdit : messages.pages.unlock}
      </Heading>

      <form onSubmit={handleSubmit} aria-label={messages.a11y.profileForm}>
        <VStack gap={{ base: 3, md: 4 }}>
          <Field.Root
            invalid={touched.username && Boolean(errors.username)}
          >
            <Field.Label>{messages.profile.username}</Field.Label>
            <Input
              value={formData.username}
              onChange={(e) => handleInputChange('username', e.target.value)}
              onBlur={() => handleBlur('username')}
              placeholder={messages.profile.username}
            />
            {touched.username && errors.username && (
              <Field.ErrorText>{errors.username}</Field.ErrorText>
            )}
          </Field.Root>

          <Field.Root
            invalid={touched.jobTitle && Boolean(errors.jobTitle)}
          >
            <Field.Label>{messages.profile.jobTitle}</Field.Label>
            <Input
              value={formData.jobTitle}
              onChange={(e) => handleInputChange('jobTitle', e.target.value)}
              onBlur={() => handleBlur('jobTitle')}
              placeholder={messages.profile.jobTitle}
            />
            {touched.jobTitle && errors.jobTitle && (
              <Field.ErrorText>{errors.jobTitle}</Field.ErrorText>
            )}
          </Field.Root>

          <Button
            type="submit"
            width="full"
            size={{ base: "md", md: "lg" }}
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {messages.profile.submit}
          </Button>
        </VStack>
      </form>
    </Box>
  )
}