import { getAuthToken } from './storage'

/**
 * Middleware helper to check if user is authenticated
 */
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false
  return !!getAuthToken()
}

/**
 * Redirect if not authenticated
 */
export function requireAuth() {
  if (typeof window !== 'undefined' && !isAuthenticated()) {
    window.location.href = '/'
  }
}
