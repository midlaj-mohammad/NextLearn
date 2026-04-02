const API_BASE_URL = 'https://nexlearn.noviindusdemosites.in'

interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
  login?: boolean
}

// 🔥 Helper to get token
const getToken = () => {
  if (typeof window === 'undefined') return null

  const storage = localStorage.getItem('auth-storage')
  return storage ? JSON.parse(storage).state?.token : null
}

// 🔥 Smart fetch wrapper
async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const url = `${API_BASE_URL}${endpoint}`

  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  }

  const token = getToken()
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    })

    const data = await response.json().catch(() => null)

    // Handle non-2xx status codes or custom success:false flags inside HTTP 200
    if (!response.ok || (data && data.success === false)) {
      let errorMessage = 'API request failed'
      
      if (data) {
        if (data.message && typeof data.message === 'string') {
          errorMessage = data.message
        } else if (data.error && typeof data.error === 'string') {
          errorMessage = data.error
        } else if (data.detail && typeof data.detail === 'string') {
          errorMessage = data.detail
        } else if (data.errors && typeof data.errors === 'object') {
          errorMessage = Object.values(data.errors).flat().join(', ')
        } else if (typeof data === 'string') {
          errorMessage = data
        }
      }

      return {
        success: false,
        error: errorMessage,
      }
    }

    return {
      success: true,
      data,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Network error',
    }
  }
}



export const authApi = {
  
  // 🔥 SEND OTP (FIXED)
  sendOtp: async (mobile: string) => {
    const formData = new FormData()
    formData.append('mobile', "+91"+mobile)

    return apiFetch<{ message: string }>('/auth/send-otp', {
      method: 'POST',
      body: formData,
    })
  },

  // 🔥 VERIFY OTP (FIXED)
  verifyOtp: async (mobile: string, otp: string) => {
    const formData = new FormData()
    formData.append('mobile', "+91"+mobile)
    formData.append('otp', otp)

    return apiFetch<{
      access_token: string
      refresh_token: string
      message: string
      login: boolean
    }>('/auth/verify-otp', {
      method: 'POST',
      body: formData,
    })
  },

  // 🔥 CREATE PROFILE (FIXED)
 // 🔥 CREATE PROFILE (FIXED)
createProfile: async (data: {
  mobile: string
  name: string
  email: string
  qualification: string
  profile_image?: File | null
}) => {
  const formData = new FormData()

  formData.append('mobile', '+91' + data.mobile.replace(/\D/g, ''))
  formData.append('name', data.name)
  formData.append('email', data.email)
  formData.append('qualification', data.qualification)

  if (data.profile_image) {
    formData.append('profile_image', data.profile_image)
  }

  return apiFetch<{
    user: any
    access_token: string
    refresh_token: string
    message: string
    login: boolean
  }>('/auth/create-profile', {
    method: 'POST',
    body: formData,
  })
},

  logout: async () => {
    return apiFetch<{ message: string }>('/auth/logout', {
      method: 'POST',
    })
  },
}





export const examApi = {

  getTests: async () => {
    return apiFetch<{
      tests: any[]
      questions: any[]
    }>('/question/list', {
      method: 'GET',
    })
  },

  getQuestions: async (testId: string) => {
    return apiFetch<{
      questions: any[]
      total_marks: number
      total_time: number
      questions_count: number
      instruction: string
      test_name: string
    }>('/question/list', {
      method: 'GET',
    })
  },

 submitAnswers: async (answersMap: any) => {
  const formattedAnswers = Object.entries(answersMap).map(([key, value]) => ({
    question_id: Number(key.replace('question_', '')),
    selected_option_id: value ? Number(value) : null,
  }))

  const formData = new FormData()
  formData.append('answers', JSON.stringify(formattedAnswers))

  console.log("Submitting:", formattedAnswers) // debug

  return apiFetch('/answers/submit', {
    method: 'POST',
    body: formData,
  })
}
}