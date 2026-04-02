'use client'

import { useEffect } from 'react'
import { useExamStore } from '@/lib/stores/examStore'
import { Clock } from 'lucide-react'

interface TimerProps {
  onTimeUp?: () => void
}

export function Timer({ onTimeUp }: TimerProps) {
  const { timeRemaining, setTimeRemaining } = useExamStore()

  useEffect(() => {
    if (timeRemaining <= 0) {
      onTimeUp?.()
      return
    }

    const interval = setInterval(() => {
      setTimeRemaining(timeRemaining - 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [timeRemaining, setTimeRemaining, onTimeUp])

  const hours = Math.floor(timeRemaining / 3600)
  const minutes = Math.floor((timeRemaining % 3600) / 60)
  const seconds = timeRemaining % 60

  const isWarning = timeRemaining < 300 // 5 minutes
  const isCritical = timeRemaining < 60 // 1 minute

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm ${
        isCritical
          ? 'bg-red-50 text-red-700'
          : isWarning
          ? 'bg-yellow-50 text-yellow-700'
          : 'bg-blue-50 text-blue-700'
      }`}
    >
      <Clock className="w-5 h-5" />
      <span>
        {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:
        {String(seconds).padStart(2, '0')}
      </span>
    </div>
  )
}
