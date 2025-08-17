export const messages = {
  // Profile form messages
  profile: {
    username: 'Username',
    jobTitle: 'Job Title',
    usernameRequired: 'Username is required',
    jobTitleRequired: 'Job title is required',
    minLength: 'Must be at least 3 characters',
    maxLength: 'Must be no more than 30 characters',
    submit: 'Save Profile',
    edit: 'Edit Profile',
    logout: 'Logout'
  },

  // Page titles and headings
  pages: {
    unlock: 'Create Your Profile',
    unlockEdit: 'Edit Your Profile',
    information: 'Character Information',
    home: 'Rick & Morty Challenge'
  },

  // Navigation messages
  navigation: {
    previous: 'Previous',
    next: 'Next'
  },

  // Footer messages
  footer: {
    versionLabel: 'Challenge Version:'
  },

  // Character modal messages
  character: {
    status: 'Status',
    species: 'Species',
    type: 'Type',
    gender: 'Gender',
    origin: 'Origin',
    location: 'Location',
    unknown: 'Unknown'
  },

  // Loading and error states
  states: {
    loading: 'Loading...',
    error: 'Something went wrong',
    noData: 'No data available',
    retry: 'Try again'
  },

  // Accessibility labels
  a11y: {
    profileForm: 'User profile form',
    characterGrid: 'Character grid',
    characterCard: 'Character card',
    characterImage: 'Character image for',
    pagination: 'Pagination navigation',
    closeModal: 'Close modal',
    editProfile: 'Edit your profile',
    logout: 'Logout from application'
  },

  // Form validation messages
  validation: {
    minLength: (min: number) => `Must be at least ${min} characters`,
    maxLength: (max: number) => `Must be no more than ${max} characters`
  },

  // General UI text
  ui: {
    tryAgain: 'Try Again',
    goHome: 'Go Home',
    redirecting: 'Redirecting...'
  },

  // Error handling messages
  errors: {
    criticalError: 'Critical Error',
    criticalErrorDescription: 'A critical error occurred that prevented the application from loading properly. Please refresh the page or contact support if the problem persists.',
    unexpectedError: 'Oops! Something went wrong',
    unexpectedErrorDescription: 'We encountered an unexpected error. This has been logged and our team will investigate.'
  },

  // App metadata
  metadata: {
    title: 'Rick & Morty Challenge',
    description: 'Next.js challenge with Rick & Morty GraphQL API'
  }
}