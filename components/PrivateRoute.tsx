'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/stores/authStore'
import { Loader2 } from 'lucide-react'

interface PrivateRouteProps {
  children: React.ReactNode
}

export function PrivateRoute({ children }: PrivateRouteProps) {
  const router = useRouter()
  const { token } = useAuthStore()
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    // Set hydrated flag after component mounts to ensure localStorage is accessed
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    // Check token only after hydration
    if (isHydrated && !token) {
      router.push('/')
    }
  }, [isHydrated, token, router])

  // Show loader while checking authentication
  if (!isHydrated || !token) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <Loader2 className="w-8 h-8 text-teal-600 animate-spin" />
      </div>
    )
  }

  return <>{children}</>
}
