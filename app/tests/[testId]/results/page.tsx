'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useExamStore } from '@/lib/stores/examStore'
import { Header } from '@/components/Header'
import { PrivateRoute } from '@/components/PrivateRoute'
import { Loader2, FileQuestion, FileCheck, FileX, FileMinus } from 'lucide-react'

interface Result {
  success: boolean
  exam_history_id: number
  score: number
  correct: number
  wrong: number
  not_attended: number
  submitted_at: string
  details: any[]
}

export default function ResultsPage() {
  const router = useRouter()
  const params = useParams()
  const testId = params.testId as string
  const { testCompleted, resetExam } = useExamStore()
  const [result, setResult] = useState<Result | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!testCompleted) {
      router.push(`/tests/instructions`)
      return
    }

    const fetchResults = () => {
      setLoading(true)
      try {
        const stored = sessionStorage.getItem('lastTestResult')
        if (stored) {
          setResult(JSON.parse(stored))
        } else {
          setError('Failed to load results.')
        }
      } catch (err) {
        setError('Error parsing results')
      }
      setLoading(false)
    }

    fetchResults()
  }, [testCompleted, router])

  const handleDone = () => {
    sessionStorage.removeItem('lastTestResult')
    resetExam()
    router.push('/tests')
  }

  if (loading) {
    return (
      <PrivateRoute>
        <Header showLogout />
        <main className="min-h-screen bg-[#f4f9f9] flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-teal-600 animate-spin" />
        </main>
      </PrivateRoute>
    )
  }

  if (error || !result) {
    return (
      <PrivateRoute>
        <Header showLogout />
        <main className="min-h-screen bg-[#f4f9f9] py-8">
          <div className="max-w-md mx-auto px-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-red-700 text-center shadow-sm">
              {error || 'Failed to load results'}
              <button 
                onClick={handleDone}
                className="mt-4 px-4 py-2 bg-[#1e293b] text-white rounded-lg block w-full"
              >
                Go Back
              </button>
            </div>
          </div>
        </main>
      </PrivateRoute>
    )
  }

  const totalQuestions = result.correct + result.wrong + result.not_attended;

  return (
    <PrivateRoute>
      <Header showLogout title="Result Page" />
      <main className="min-h-screen bg-[#f4f9f9] flex justify-center pt-8">
        <div className="w-full max-w-sm px-4">
          
          {/* Banner */}
          <div className="bg-gradient-to-b from-[#18819e] to-[#1e344b] rounded-xl p-8 mb-8 text-center shadow-lg">
            <p className="text-white/90 text-[13px] font-medium mb-1">Marks Obtained:</p>
            <h2 className="text-white text-[56px] font-medium tracking-tight leading-none mb-2">
              {result.score} <span className="text-4xl mx-1">/</span> {totalQuestions}
            </h2>
          </div>

          {/* Stats List */}
          <div className="space-y-6 mb-10 px-1">
            {/* Total Questions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-md bg-[#eab308] flex items-center justify-center shadow-sm">
                  <FileQuestion className="w-[18px] h-[18px] text-white" />
                </div>
                <span className="text-[#334155] text-[15px] font-medium">Total Questions:</span>
              </div>
              <span className="font-bold text-[#1e293b] text-[17px]">
                {String(totalQuestions).padStart(3, '0')}
              </span>
            </div>

            {/* Correct Answers */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-md bg-[#22c55e] flex items-center justify-center shadow-sm">
                  <FileCheck className="w-[18px] h-[18px] text-white" />
                </div>
                <span className="text-[#334155] text-[15px] font-medium">Correct Answers:</span>
              </div>
              <span className="font-bold text-[#1e293b] text-[17px]">
                {String(result.correct).padStart(3, '0')}
              </span>
            </div>

            {/* Incorrect Answers */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-md bg-[#ef4444] flex items-center justify-center shadow-sm">
                  <FileX className="w-[18px] h-[18px] text-white" />
                </div>
                <span className="text-[#334155] text-[15px] font-medium">Incorrect Answers:</span>
              </div>
              <span className="font-bold text-[#1e293b] text-[17px]">
                {String(result.wrong).padStart(3, '0')}
              </span>
            </div>

            {/* Not Attended */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-md bg-[#57534e] flex items-center justify-center shadow-sm">
                  <FileMinus className="w-[18px] h-[18px] text-white" />
                </div>
                <span className="text-[#334155] text-[15px] font-medium">Not Attended Questions:</span>
              </div>
              <span className="font-bold text-[#1e293b] text-[17px]">
                {String(result.not_attended).padStart(3, '0')}
              </span>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={handleDone}
            className="w-full py-[14px] bg-[#1e293b] text-white text-[15px] font-semibold rounded-xl hover:bg-slate-800 transition-colors shadow-md"
          >
            Done
          </button>
          
        </div>
      </main>
    </PrivateRoute>
  )
}
