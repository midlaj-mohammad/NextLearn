'use client'

import { useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useAuthStore } from '@/lib/stores/authStore'
import { useExamStore } from '@/lib/stores/examStore'
import { Header } from '@/components/Header'
import { PrivateRoute } from '@/components/PrivateRoute'
import { AlertCircle } from 'lucide-react'

// Exact instructions as shown in your design
const INSTRUCTIONS = [
  'You have 100 minutes to complete the test.',
  'Test consists of 100 multiple-choice questions.',
  'You are allowed 2 retest attempts if you do not pass on the first try.',
  'Each incorrect answer will incur a negative mark of -1/4.',
  'Ensure you are in a quiet environment and have a stable internet connection.',
  'Keep an eye on the timer, and try to answer all questions within the given time.',
  'Do not use any external resources such as dictionaries, websites, or assistance.',
  'Complete the test honestly to accurately assess your proficiency level.',
  'Check answers before submitting.',
  'Your test results will be displayed immediately after submission, indicating whether you have passed or need to retake the test.',
]

export default function InstructionsPage() {
  const router = useRouter()
  const params = useParams()
  const testId = params.testId as string
  const { token } = useAuthStore()
  const { testDetails, startTest, setQuestions } = useExamStore()

  // If testDetails is not loaded yet, fetch questions which includes test metadata
  useEffect(() => {
    const loadTestDetails = async () => {
      if (!testDetails && token) {
        const { examApi } = await import('@/lib/api')
        const result = await examApi.getQuestions(testId)
        if (result.success && result.data) {
          useExamStore.getState().setTestDetails({
            totalQuestions: result.data.questions.length,
            totalMarks: result.data.total_marks,
            testDuration: result.data.total_time,
            testName: 'Test'
          })
        }
      }
    }
    loadTestDetails()
  }, [testId, token, testDetails])

  const handleStartTest = async () => {
    const { examApi } = await import('@/lib/api')
    const result = await examApi.getQuestions(testId) // Pass testId to get specific questions
    
    if (result.success && result.data?.questions) {
      setQuestions(result.data.questions)
      startTest()
      router.push(`/tests/test`) // Navigate to actual exam page
    }
  }


  console.log({testDetails});
  

  // Show loading state while testDetails are being fetched
  if (!testDetails) {
    return (
      <PrivateRoute>
        <Header showLogout />
        <main className="min-h-screen bg-gray-50 py-8">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="animate-pulse">
                <div className="h-8 bg-gray-200 rounded w-3/4 mx-auto mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
              </div>
              <p className="text-gray-600 mt-4">Loading test details...</p>
            </div>
          </div>
        </main>
      </PrivateRoute>
    )
  }

  return (
    <PrivateRoute>
      <Header showLogout title={testDetails.testName || "Ancient Indian History MCQ"} />
      <main className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-8">
            {/* Test Info - Dark themed metrics card exactly as design */}
            <div className="grid grid-cols-3 gap-4 mb-8 bg-gray-900 rounded-lg p-6">
              <div className="text-center">
                <p className="text-gray-400 text-sm uppercase tracking-wide">
                  Total MCQs
                </p>
                <p className="text-white text-3xl font-bold">
                  {testDetails.totalQuestions || 100}
                </p>
              </div>
              <div className="text-center border-l border-r border-gray-700">
                <p className="text-gray-400 text-sm uppercase tracking-wide">
                  Total marks
                </p>
                <p className="text-white text-3xl font-bold">
                  {testDetails.totalMarks || 100}
                </p>
              </div>
              <div className="text-center">
                <p className="text-gray-400 text-sm uppercase tracking-wide">
                  Total time
                </p>
                <p className="text-white text-3xl font-bold">
                  {testDetails.testDuration || 90}:00
                </p>
              </div>
            </div>

            {/* Instructions Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Instructions:
              </h2>
              <ol className="space-y-3">
                {INSTRUCTIONS.map((instruction, index) => (
                  <li
                    key={index}
                    className="flex gap-4 text-gray-700 leading-relaxed"
                  >
                    <span className="flex-shrink-0 font-bold text-teal-600">
                      {index + 1}.
                    </span>
                    <span>{instruction}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Alert Box */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-amber-900 text-sm">
                Please ensure you have read and understood all instructions before
                starting the test.
              </p>
            </div>

            {/* Start Button */}
            <button
              onClick={handleStartTest}
              className="w-full py-4 bg-gray-900 text-white font-bold text-lg rounded-lg hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
            >
              Start Test
            </button>
          </div>
        </div>
      </main>
    </PrivateRoute>
  )
}