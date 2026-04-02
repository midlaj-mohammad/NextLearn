// Helper function to safely access localStorage
export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  
  try {
    const authStorage = localStorage.getItem('auth-storage')
    if (authStorage) {
      const parsed = JSON.parse(authStorage)
      return parsed.state?.token || null
    }
  } catch (error) {
    console.error('Error reading auth token:', error)
  }
  
  return null
}

export function getAuthUser() {
  if (typeof window === 'undefined') return null
  
  try {
    const authStorage = localStorage.getItem('auth-storage')
    if (authStorage) {
      const parsed = JSON.parse(authStorage)
      return parsed.state?.user || null
    }
  } catch (error) {
    console.error('Error reading user:', error)
  }
  
  return null
}
