'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/stores/authStore'
import { authApi } from '@/lib/api'
import { AuthCard } from '@/components/AuthCard'
import { Loader2 } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const { setPhone, setLoading, setError, error, isLoading } = useAuthStore()
  const [phone, setLocalPhone] = useState('')
  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!phone || phone.length < 10) {
      setError('Please enter a valid phone number')
      return
    }

    setLoading(true)
    setError(null)

    const result = await authApi.sendOtp(phone)
    
    if (result.success) {
      setPhone(phone)
      router.push('/login/otp')
    } else {
      setError(result.error || 'Failed to send OTP')
    }
    
    setLoading(false)
  }

  return (
    <AuthCard
      title="Enter your phone number"
      subtitle="We use your mobile number to identify your account"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone number
          </label>
          <div className="flex gap-2">
            <div className="flex items-center px-3 bg-gray-50 border border-gray-300 rounded-lg">
              <span className="text-gray-600 font-medium">🇮🇳 +91</span>
            </div>
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                setLocalPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
              }}
              placeholder="1234 567891"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition"
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            By logging in you agree to the Terms & Conditions
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading || !phone}
          className="w-full py-3 bg-teal-600 text-white font-bold rounded-lg hover:bg-teal-700 disabled:bg-gray-400 transition-colors flex items-center justify-center gap-2"
        >
          {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          {isLoading ? 'Sending...' : 'Get Started'}
        </button>
      </form>
    </AuthCard>
  )
}
