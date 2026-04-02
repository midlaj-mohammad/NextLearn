'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/stores/authStore'
import { authApi } from '@/lib/api'
import { AuthCard } from '@/components/AuthCard'
import { Loader2, Upload, X, Camera, User, Mail, GraduationCap, Phone } from 'lucide-react'

export default function ProfilePage() {
  const router = useRouter()
  const { token, phone, setUser, setLoading, setError, error, isLoading,setToken } = useAuthStore()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [qualification, setQualification] = useState('')
  const [mobile, setMobile] = useState('')
  const [profileImage, setProfileImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')
  const [isHydrated, setIsHydrated] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    if (isHydrated && !phone) {
      router.push('/')
    }
    // Pre-fill mobile if available from auth store
    if (phone) {
      setMobile(phone)
    }
  }, [isHydrated, phone, router])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Please upload an image file')
        return
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size should be less than 5MB')
        return
      }
      
      setProfileImage(file)
      const previewUrl = URL.createObjectURL(file)
      setImagePreview(previewUrl)
      setError(null)
    }
  }

  const removeImage = () => {
    setProfileImage(null)
    setImagePreview('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  if (!name.trim()) {
    setError('Please enter your name')
    return
  }

  if (!email.trim()) {
    setError('Please enter your email address')
    return
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    setError('Please enter a valid email address')
    return
  }

  if (!qualification) {
    setError('Please select your qualification')
    return
  }

  if (!mobile.trim()) {
    setError('Please enter your mobile number')
    return
  }

  const mobileRegex = /^[0-9]{10}$/
  if (!mobileRegex.test(mobile.replace(/\D/g, ''))) {
    setError('Please enter a valid 10-digit mobile number')
    return
  }

  setLoading(true)
  setError(null)

  // ✅ SEND OBJECT (NOT FormData)
  const result = await authApi.createProfile({
    name: name.trim(),
    email: email.trim(),
    qualification,
    mobile: mobile.replace(/\D/g, ''),
    profile_image: profileImage, // can be null
  })

  if (result.success) {
    if (result.data?.access_token) {
      setToken(result.data.access_token)
    }

    if (result.data?.user) {
      setUser(result.data.user)
    }

    router.push('/tests/instructions')
  } else {
    setError(result.error || 'Failed to create profile')
  }

  setLoading(false)
}

  // Qualification options
  const qualificationOptions = [
    { value: '', label: 'Select your qualification' },
    { value: '10th', label: '10th Pass' },
    { value: '12th', label: '12th Pass' },
    { value: 'diploma', label: 'Diploma' },
    { value: 'bachelors', label: "Bachelor's Degree" },
    { value: 'masters', label: "Master's Degree" },
    { value: 'phd', label: 'PhD' },
    { value: 'other', label: 'Other' }
  ]

  return (
    <AuthCard
      title="Complete Your Profile"
      subtitle="Tell us a bit about yourself to personalize your learning experience"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Photo Upload */}
        <div className="flex flex-col items-center space-y-3">
          <div className="relative">
            <div 
              className="w-28 h-28 rounded-full bg-gradient-to-br from-teal-100 to-teal-200 flex items-center justify-center border-4 border-teal-600 shadow-lg overflow-hidden cursor-pointer group"
              onClick={() => fileInputRef.current?.click()}
            >
              {imagePreview ? (
                <img 
                  src={imagePreview} 
                  alt="Profile preview" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-teal-600">
                  <Camera className="w-8 h-8 mb-1" />
                  <span className="text-xs">Add</span>
                </div>
              )}
            </div>
            
            {imagePreview && (
              <button
                type="button"
                onClick={removeImage}
                className="absolute -top-1 -right-1 w-7 h-7 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors shadow-md"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>
          
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-sm text-teal-600 hover:text-teal-700 font-medium"
          >
            {imagePreview ? 'Change photo' : 'Upload profile photo'}
          </button>
          <p className="text-xs text-gray-500">JPG, PNG or GIF (Max 5MB)</p>
        </div>

        {/* Name Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition"
            />
          </div>
        </div>

        {/* Mobile Number Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mobile Number <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Phone className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="Enter 10-digit mobile number"
              maxLength={10}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition"
            />
          </div>
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition"
            />
          </div>
        </div>

        {/* Qualification Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Qualification <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <GraduationCap className="h-5 w-5 text-gray-400" />
            </div>
            <select
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition bg-white appearance-none"
            >
              {qualificationOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 bg-gradient-to-r from-teal-600 to-teal-700 text-white font-bold rounded-lg hover:from-teal-700 hover:to-teal-800 disabled:from-gray-400 disabled:to-gray-400 transition-all duration-200 flex items-center justify-center gap-2 shadow-md"
        >
          {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          {isLoading ? 'Creating Profile...' : 'Get Started'}
        </button>
      </form>
    </AuthCard>
  )
}