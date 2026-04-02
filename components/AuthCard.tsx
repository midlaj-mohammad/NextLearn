'use client'

interface AuthCardProps {
  children: React.ReactNode
  title: string
  subtitle?: string
}

export function AuthCard({ children, title, subtitle }: AuthCardProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Background matching the dark navy with abstract curves */}
   <div className="absolute inset-0 -z-10">
  <div
    className="absolute inset-0"
    style={{
      backgroundImage: 'url(/bg.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      filter: 'brightness(0.4)',
    }}
  />
</div>

      {/* Card container — matches exact Figma split layout */}
      <div className="flex rounded-2xl overflow-hidden shadow-2xl w-full max-w-4xl" style={{ minHeight: '390px' }}>
        
        {/* Left panel — dark navy with logo + illustration */}
        <div
          className="hidden lg:flex flex-col items-center justify-center p-10 flex-1"
          style={{ background: '#1C3141' }}
        >
          {/* NexLearn Logo */}
          <div className="mb-6">
            <img
              src="/nextlogo.png"
              alt="NexLearn"
              className="h-24 w-auto object-contain"
            
            />
          </div>

          {/* Illustration */}
          <div className="w-full max-w-xs">
            <img
              src="/nxtimg.png"
              alt="Learning illustration"
              className="w-full h-70 object-contain"
            />
          </div>
        </div>

        {/* Right panel — white form area */}
        <div className="bg-white flex flex-col justify-between p-8 lg:p-10 w-full lg:w-auto lg:min-w-[360px]">
          <div>
            <div className="mb-24">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
              {subtitle && <p className="text-gray-500 text-sm leading-snug">{subtitle}</p>}
            </div>

            {children}
          </div>
        </div>
      </div>
    </div>
  )
}