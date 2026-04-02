'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/stores/authStore'
import { useExamStore } from '@/lib/stores/examStore'
import { examApi } from '@/lib/api'
import { Header } from '@/components/Header'
import { PrivateRoute } from '@/components/PrivateRoute'
import { Loader2, BookOpen } from 'lucide-react'

interface Test {
  id: string
  name: string
  description: string
  totalQuestions: number
  totalMarks: number
  duration: number
}

function formatTime(minutes: number) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:00`
  return `${String(m).padStart(2, '0')}:00`
}

export default function TestsPage() {
  const router = useRouter()
  const { user } = useAuthStore()
  const { setTestDetails, resetExam } = useExamStore()
  const [tests, setTests] = useState<Test[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTests = async () => {
      setLoading(true)
      const result = await examApi.getTests()
      console.log(result ,'--- TESTS API RESPONSE ---');
      
      if (result.success && result.data) {
        setTests(result.data.questions)
      } else {
        setError(result.error || 'Failed to load tests')
      }
      setLoading(false)
    }
    fetchTests()
  }, [])


  const handleStartTest = (test: Test) => {
    resetExam()
    setTestDetails({
      totalQuestions: test.totalQuestions,
      totalMarks: test.totalMarks,
      testDuration: test.duration,
      testName: test.name,
      description: test.description,
    })
    router.push(`/tests/${test.id}/instructions`)
  }

  return (
    <PrivateRoute>
      <div className="min-h-screen" style={{ background: '#1a1a2e' }}>
        <Header showLogout title="Available Tests" />

        <div className="px-4 py-8">
          <div className="max-w-5xl mx-auto rounded-2xl" style={{ background: '#eef2f7' }}>
            <div className="p-8 md:p-10">

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">
                  Welcome, {user?.name || 'Student'}!
                </h2>
                <p className="text-gray-500 text-sm">
                  Choose a test below to start your learning journey
                </p>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-24">
                  <Loader2 className="w-8 h-8 animate-spin" style={{ color: '#1C3141' }} />
                </div>
              ) : error ? (
                <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-red-700 text-sm">
                  {error}
                </div>
              ) : tests.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-gray-400">
                  <BookOpen className="w-12 h-12 mb-3" />
                  <p className="text-sm">No tests available at the moment</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {tests.map((test) => (
                    <div
                      key={test.id}
                      className="bg-white rounded-xl overflow-hidden flex flex-col"
                      style={{ boxShadow: '0 2px 10px rgba(0,0,0,0.07)' }}
                    >
                      <div className="h-1.5 w-full" style={{ background: '#1C3141' }} />

                      <div className="p-5 flex flex-col flex-1">
                        <h3 className="text-base font-bold text-gray-900 mb-1 leading-snug">
                          {test.name}
                        </h3>
                        <p className="text-gray-400 text-xs mb-4 line-clamp-2 leading-relaxed">
                          {test.description}
                        </p>

                        <div
                          className="grid grid-cols-3 rounded-lg overflow-hidden text-white text-center mb-4"
                          style={{ background: '#1C3141' }}
                        >
                          <div className="py-3 px-2">
                            <p className="text-[10px] uppercase tracking-widest opacity-60 mb-0.5">MCQ's</p>
                            <p className="text-xl font-bold">{test.totalQuestions}</p>
                          </div>
                          <div
                            className="py-3 px-2"
                            style={{
                              borderLeft: '1px solid rgba(255,255,255,0.1)',
                              borderRight: '1px solid rgba(255,255,255,0.1)',
                            }}
                          >
                            <p className="text-[10px] uppercase tracking-widest opacity-60 mb-0.5">Marks</p>
                            <p className="text-xl font-bold">{test.totalMarks}</p>
                          </div>
                          <div className="py-3 px-2">
                            <p className="text-[10px] uppercase tracking-widest opacity-60 mb-0.5">Time</p>
                            <p className="text-xl font-bold">{formatTime(test.duration)}</p>
                          </div>
                        </div>

                        <button
                          onClick={() => handleStartTest(test)}
                          className="mt-auto w-full py-2.5 rounded-lg text-sm font-bold text-white transition-opacity hover:opacity-90"
                          style={{ background: '#1C3141' }}
                        >
                          Start Test
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </PrivateRoute>
  )
}