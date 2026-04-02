'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/stores/authStore'
import { authApi } from '@/lib/api'
import { AuthCard } from '@/components/AuthCard'
import { Loader2 } from 'lucide-react'

export default function OtpPage() {
  const router = useRouter()
  const { phone, setOtp, setToken, setLoading, setError, error, isLoading } = useAuthStore()
  const [otp, setLocalOtp] = useState('')
  const [resendTimer, setResendTimer] = useState(0)
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    if (isHydrated && !phone) {
      router.push('/')
    }
  }, [isHydrated, phone, router])

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [resendTimer])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit code')
      return
    }

    setLoading(true)
    setError(null)

    const result = await authApi.verifyOtp(phone, otp)
    
    if (result.success) {
      setOtp(otp)
      
      // Store token if available
      if (result.data?.access_token) {
        setToken(result.data.access_token)
      }
      // Check if user exists (login) or is new (registration)
      if (result.data?.login === false) {
        // New user - redirect to profile creation
        router.push('/login/profile')
      } else {
        // Existing user - redirect to tests
        router.push('/tests/instructions')
      }
    } else {
      setError(result.error || 'Invalid OTP')
    }
    
    setLoading(false)
  }

  const handleResendOtp = async () => {
    setLoading(true)
    const result = await authApi.sendOtp(phone)
    if (result.success) {
      setResendTimer(60)
      setError(null)
    } else {
      setError('Failed to resend OTP')
    }
    setLoading(false)
  }

  return (
    <AuthCard
      title="Enter the code we texted you"
      subtitle={`We've sent an SMS to +91 ${phone}`}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            SMS code
          </label>
          <input
            type="text"
            value={otp}
            onChange={(e) => setLocalOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="123 456"
            maxLength={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition text-center text-2xl tracking-widest"
          />
          <p className="text-xs text-gray-500 mt-2">
            Your 6 digit code is on its way. This can sometimes take a few moments to arrive.
          </p>
        </div>

        <button
          type="button"
          onClick={handleResendOtp}
          disabled={resendTimer > 0 || isLoading}
          className="text-teal-600 hover:text-teal-700 text-sm font-medium disabled:text-gray-400"
        >
          {resendTimer > 0 ? `Resend code (${resendTimer}s)` : 'Resend code'}
        </button>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading || otp.length !== 6}
          className="w-full py-3 bg-teal-600 text-white font-bold rounded-lg hover:bg-teal-700 disabled:bg-gray-400 transition-colors flex items-center justify-center gap-2"
        >
          {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          {isLoading ? 'Verifying...' : 'Get Started'}
        </button>
      </form>
    </AuthCard>
  )
}
