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
    next: 'Next',
    page: 'Page',
    of: 'of',
    goToPage: 'Go to page',
    firstPage: 'Go to first page',
    lastPage: 'Go to last page'
  },

  // Footer messages
  footer: {
    versionLabel: 'Challenge Version:'
  },

  // Character modal messages
  character: {
    details: 'Character Details',
    close: 'Close',
    status: 'Status',
    species: 'Species',
    type: 'Type',
    gender: 'Gender',
    origin: 'Origin',
    location: 'Location',
    episodes: 'Episodes',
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
    modal: 'Character details modal',
    closeModal: 'Close modal',
    editProfile: 'Edit your profile',
    logout: 'Logout from application'
  },

  // Form validation messages
  validation: {
    required: 'This field is required',
    minLength: (min: number) => `Must be at least ${min} characters`,
    maxLength: (max: number) => `Must be no more than ${max} characters`,
    invalidFormat: 'Invalid format'
  },

  // General UI text
  ui: {
    save: 'Save',
    cancel: 'Cancel',
    confirm: 'Confirm',
    delete: 'Delete',
    edit: 'Edit',
    view: 'View',
    back: 'Back',
    continue: 'Continue'
  }
}