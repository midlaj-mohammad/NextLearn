'use client'

import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/stores/authStore'

interface HeaderProps {
  showLogout?: boolean
  title?: string
}

export function Header({ showLogout = false, title }: HeaderProps) {
  const router = useRouter()
  const { logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between relative min-h-[70px]">
        
        {/* Left Section: Title (If any) */}
        <div className="flex-1 flex items-center justify-start">
          {/* {title && <h2 className="text-[17px] font-semibold text-gray-900">{title}</h2>} */}
        </div>

        {/* Center Section: Logo (Absolutely centered for perfect placement) */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
          <div className="w-[180px] h-auto">
            <img src="/nxt.png" alt="NexLearn" className="w-full h-auto object-contain" />
          </div>
        </div>

        {/* Right Section: Actions */}
        <div className="flex-1 flex justify-end">
          {showLogout && (
            <button
              onClick={handleLogout}
              className="px-6 py-[9px] bg-[#18819e] text-white rounded-md hover:bg-[#136b85] transition-colors font-medium text-[15px] shadow-sm tracking-wide"
            >
              Logout
            </button>
          )}
        </div>
        
      </div>
    </header>
  )
}
