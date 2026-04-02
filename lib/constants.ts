/**
 * API Configuration
 */
export const API_CONFIG = {
  BASE_URL: 'https://test.nexlearn.tech',
  TIMEOUT: 30000,
  RETRY_COUNT: 3,
}

/**
 * Test Configuration
 */
export const TEST_CONFIG = {
  MIN_PASS_PERCENTAGE: 40,
  TIMER_WARNING_5_MIN: 300,
  TIMER_CRITICAL_1_MIN: 60,
  NEGATIVE_MARK_PER_WRONG: 0.25,
}

/**
 * Storage Keys
 */
export const STORAGE_KEYS = {
  AUTH: 'auth-storage',
  EXAM: 'exam-storage',
  USER_PREFERENCES: 'user-preferences',
}

/**
 * Route Paths
 */
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  LOGIN_OTP: '/login/otp',
  LOGIN_PROFILE: '/login/profile',
  TESTS: '/tests',
  TEST_INSTRUCTIONS: (testId: string) => `/tests/${testId}/instructions`,
  TEST_EXAM: (testId: string) => `/tests/${testId}/test`,
  TEST_RESULTS: (testId: string) => `/tests/${testId}/results`,
}

/**
 * Qualification Options
 */
export const QUALIFICATIONS = [
  { value: '12th', label: '12th Pass' },
  { value: 'diploma', label: 'Diploma' },
  { value: 'bachelors', label: "Bachelor's Degree" },
  { value: 'masters', label: "Master's Degree" },
  { value: 'phd', label: 'PhD' },
]

/**
 * Answer Options
 */
export const ANSWER_OPTIONS = ['a', 'b', 'c', 'd'] as const

/**
 * Status Indicators
 */
export const STATUS = {
  ANSWERED: 'answered',
  UNANSWERED: 'unanswered',
  MARKED_FOR_REVIEW: 'marked_for_review',
  ANSWERED_AND_MARKED: 'answered_and_marked',
}
