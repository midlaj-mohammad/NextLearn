'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useAuthStore } from '@/lib/stores/authStore'
import { useExamStore } from '@/lib/stores/examStore'
import { examApi } from '@/lib/api'
import { Header } from '@/components/Header'
import { PrivateRoute } from '@/components/PrivateRoute'
import { Timer } from '@/components/Timer'
import { QuestionGrid } from '@/components/QuestionGrid'
import { Loader2, BookOpen, X, ChevronRight } from 'lucide-react'

// ─── Comprehensive Paragraph Modal ─────────────────────────────────────────
function ComprehensiveParagraphModal({
  description,
  onClose,
}: {
  description: string
  onClose: () => void
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg w-full max-w-2xl max-h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-800">
            Comprehensive Paragraph
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto px-6 py-4 flex-1 text-sm text-gray-700 leading-relaxed space-y-3">
        
            <>
              <p>
                Ancient Indian history spans several millennia and offers a profound
                glimpse into the origins of one of the world's oldest and most diverse
                civilizations. It begins with the Indus Valley Civilization (c. 2500–1500
                BCE), which is renowned for its advanced urban planning, architecture, and
                water management systems. Cities like Harappa and Mohenjo-Daro were highly
                developed, with sophisticated drainage systems and well-organized streets,
                showcasing the early brilliance of Indian civilization.
              </p>
              <p>
                It was during this time that the varna system (social hierarchy) began to
                develop, which later evolved into the caste system. The Vedic Age also
                witnessed the rise of important kingdoms and the spread of agricultural
                practices across the region, significantly impacting the social and cultural
                fabric of ancient India.
              </p>
              <p>
                The 6th century BCE marked a turning point with the emergence of new
                religious and philosophical movements. Buddhism and Jainism, led by Gautama
                Buddha and Mahavira, challenged the existing Vedic orthodoxy and offered
                alternative paths to spiritual enlightenment.
              </p>
              <p>
                The Maurya Empire (c. 322–185 BCE), founded by Chandragupta Maurya, became
                the first large empire to unify much of the Indian subcontinent. Under
                Ashoka the Great, the empire reached its zenith, and Buddhism flourished
                both in India and abroad.
              </p>
            </>
        
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-8 py-2 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition-colors"
          >
            Minimize
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Submit Confirmation Modal (Enhanced) ───────────────────────────────────
function SubmitConfirmModal({
  submitting,
  onCancel,
  onConfirm,
}: {
  submitting: boolean
  onCancel: () => void
  onConfirm: () => void
}) {
  const { answers, questions, timeRemaining } = useExamStore()
  
  // Calculate statistics
  const totalQuestions = questions.length
  const answeredQuestions = Array.from(answers.values()).filter(a => a.isAnswered).length
  const markedForReview = Array.from(answers.values()).filter(a => a.isMarkedForReview).length
  
  // Format remaining time
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
    >
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        {/* Header with close button */}
        <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-900">
            Are you sure you want to submit the test?
          </h3>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Warning message */}
        <div className="px-6 pt-4">
          <p className="text-sm text-amber-600 bg-amber-50 p-3 rounded-lg flex items-center gap-2">
            <span className="text-lg">⚠️</span>
            You won't be able to change your answers after submission.
          </p>
        </div>

        {/* Statistics grid */}
        <div className="px-6 py-4">
          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            {/* Remaining Time */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Remaining Time:</span>
              <span className="text-sm font-mono font-semibold text-amber-600">
                ⏱ {formatTime(timeRemaining)}
              </span>
            </div>

            {/* Divider */}
            <div className="h-px bg-gray-200" />

            {/* Total Questions */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Questions:</span>
              <span className="text-sm font-semibold text-gray-900">
                {totalQuestions.toString().padStart(3, '0')}
              </span>
            </div>

            {/* Questions Answered */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Questions Answered:</span>
              <span className="text-sm font-semibold text-green-600">
                {answeredQuestions.toString().padStart(3, '0')}
              </span>
            </div>

            {/* Marked for Review */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Marked for review:</span>
              <span className="text-sm font-semibold text-purple-600">
                {markedForReview.toString().padStart(3, '0')}
              </span>
            </div>

            {/* Unanswered warning (if any) */}
            {totalQuestions - answeredQuestions > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-red-600">Not Answered:</span>
                  <span className="font-semibold text-red-600">
                    {(totalQuestions - answeredQuestions).toString().padStart(3, '0')}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="px-6 pb-6 flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={submitting}
            className="flex-1 px-4 py-2.5 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 disabled:bg-gray-400 transition-colors flex items-center justify-center gap-2"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            {submitting ? 'Submitting...' : 'Submit Test'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Question Status Legend ──────────────────────────────────────────────────
function StatusLegend() {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 px-1">
      <span className="flex items-center gap-1.5 text-xs text-gray-600">
        <span className="w-3 h-3 rounded-sm bg-green-500 inline-block" />
        Attended
      </span>
      <span className="flex items-center gap-1.5 text-xs text-gray-600">
        <span className="w-3 h-3 rounded-sm bg-red-500 inline-block" />
        Not Attended
      </span>
      <span className="flex items-center gap-1.5 text-xs text-gray-600">
        <span className="w-3 h-3 rounded-sm bg-purple-600 inline-block" />
        Marked For Review
      </span>
      <span className="flex items-center gap-1.5 text-xs text-gray-600">
        <span
          className="w-3 h-3 rounded-sm inline-block"
          style={{
            background:
              'linear-gradient(135deg, #7c3aed 50%, #22c55e 50%)',
          }}
        />
        Answered and Marked For Review
      </span>
    </div>
  )
}

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function TestPage() {
  const router = useRouter()
  const params = useParams()
  const testId = params.testId as string
  const { token } = useAuthStore()
  const {
    testStarted,
    testCompleted,
    questions,
    currentQuestionIndex,
    answers,
    nextQuestion,
    prevQuestion,
    testDetails,
  } = useExamStore()

  const [submitting, setSubmitting] = useState(false)
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false)
  const [showParagraph, setShowParagraph] = useState(false)
  const [loading, setLoading] = useState(false)
  const [hasLoaded, setHasLoaded] = useState(false)

  // ── Load questions ──────────────────────────────────────────────────────────
  useEffect(() => {
    const loadTestDetails = async () => {
      if (!hasLoaded && token && !loading) {
        setLoading(true)
        try {
          const result = await examApi.getQuestions(testId)
          if (result.success && result.data) {
            const transformedQuestions = result.data.questions.map((q: any) => ({
              id: q.question_id,
              question: q.question,
              options: q.options.map((opt: any) => ({
                id: opt.id,
                text: opt.option,
              })),
              image: q.image,
            }))

            useExamStore.getState().setQuestions(transformedQuestions)

            const initialAnswers = new Map(
              transformedQuestions.map((q: any) => [
                q.id,
                {
                  questionId: q.id,
                  selectedOption: null,
                  isMarkedForReview: false,
                  isAnswered: false,
                },
              ])
            )
            useExamStore.getState().answers = initialAnswers
            useExamStore.getState().setTimeRemaining(result.data.total_time * 60)
            useExamStore.getState().setTestDetails({
              totalQuestions: result.data.questions_count,
              totalMarks: result.data.total_marks,
              testDuration: result.data.total_time,
              testName: result.data.test_name || 'Ancient Indian History MCQ',
              description: result.data.instruction,
            })
            useExamStore.getState().startTest()
            setHasLoaded(true)
          }
        } catch (error) {
          console.error('Failed to load test details:', error)
        } finally {
          setLoading(false)
        }
      }
    }
    loadTestDetails()
  }, [testId, token, hasLoaded, loading])

  useEffect(() => {
    // If the test has already been completed, we should not redirect to tests list
    // because it might interrupt the router.push to results page.
    if ((!testStarted && !testCompleted && !loading) || (questions.length === 0 && !loading)) {
      router.push(`/tests`)
    }
  }, [testStarted, testCompleted, questions, testId, router, loading])

  // ── Submit ──────────────────────────────────────────────────────────────────
  const handleSubmitTest = async () => {
    setSubmitting(true)
    const { getAnswersForSubmission, endTest } = useExamStore.getState()
    const answers = getAnswersForSubmission()
    const result = await examApi.submitAnswers(answers as any)
    if (result.success) {
      sessionStorage.setItem('lastTestResult', JSON.stringify(result.data || result))
      endTest()
      router.push(`/tests/${testId}/results`)
    }
    setSubmitting(false)
  }

  // ── Mark for review ─────────────────────────────────────────────────────────
  const handleMarkForReview = () => {
    const currentQuestion = questions[currentQuestionIndex]
    if (!currentQuestion) return
    const state = useExamStore.getState()
    const answer = state.answers.get(currentQuestion.id)
    if (answer) {
      state.answers.set(currentQuestion.id, {
        ...answer,
        isMarkedForReview: !answer.isMarkedForReview,
      })
      // trigger re-render
      useExamStore.setState({ answers: new Map(state.answers) })
    }
    nextQuestion()
  }

  // ── Answer select ───────────────────────────────────────────────────────────
  const handleSelectOption = (optionId: number) => {
    const currentQuestion = questions[currentQuestionIndex]
    if (!currentQuestion) return

    const state = useExamStore.getState()

    state.answers.set(currentQuestion.id, {
      questionId: currentQuestion.id,
      selectedOption: optionId,
      isMarkedForReview:
        state.answers.get(currentQuestion.id)?.isMarkedForReview || false,
      isAnswered: true,
    })

    useExamStore.setState({ answers: new Map(state.answers) })
  }

  // ── Computed values ─────────────────────────────────────────────────────────
  const currentQuestion = questions[currentQuestionIndex]
  const currentAnswer = currentQuestion ? answers?.get(currentQuestion.id) : null
  const isMarked = currentAnswer?.isMarkedForReview || false

  // ── Loading state ───────────────────────────────────────────────────────────
  if (loading || questions.length === 0) {
    return (
      <PrivateRoute>
        <Header showLogout />
        <main className="min-h-screen bg-gray-900 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-teal-400 animate-spin" />
        </main>
      </PrivateRoute>
    )
  }

  // ─────────────────────────────────────────────────────────────────────────────
  return (
    <PrivateRoute>
      {/* Dark outer wrapper */}
      <div className="min-h-screen ">
        <Header showLogout />

        <main className="py-6 px-4">
          {/* White card container */}
          <div className="max-w-7xl mx-auto bg-white rounded-2xl overflow-hidden">
            {/* ── Top bar: Test title + question counter ── */}
            <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200">
              <span className="text-sm font-semibold text-gray-700">
                {testDetails?.testName || 'Ancient Indian History MCQ'}
              </span>
              <span className="text-sm font-semibold text-gray-700">
                {String(currentQuestionIndex + 1).padStart(2, '0')}/
                {String(questions.length).padStart(2, '0')}
              </span>
            </div>

            <div className="flex flex-col lg:flex-row">
              {/* ── Left: Question Area ───────────────────────────────── */}
              <div className="flex-1 px-6 py-5 border-r border-gray-100">
                {/* Read Comprehensive Paragraph button */}
                {testDetails?.description && (
                  <button
                    onClick={() => setShowParagraph(true)}
                    className="flex items-center gap-2 mb-5 px-4 py-2 bg-teal-600 text-white text-sm font-semibold rounded-lg hover:bg-teal-700 transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    Read Comprehensive Paragraph
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}

                {/* Question text */}
                <p className="text-sm text-gray-800 mb-4 leading-relaxed">
                  {currentQuestionIndex + 1}.{' '}
                  {currentQuestion?.question ||
                    'Identify the site shown in the image below, which is one of the major urban centers of the Indus Valley Civilization.'}
                </p>

                {/* Question image */}
                {currentQuestion?.image && (
                  <div className="mb-5">
                    <img
                      src={currentQuestion.image}
                      alt="Question"
                      className="max-h-48 rounded-lg object-cover border border-gray-200"
                    />
                  </div>
                )}

                {/* Options */}
                <p className="text-xs text-gray-500 mb-3">Choose the answer:</p>
                <div className="space-y-2">
                  {currentQuestion?.options?.map((opt: any) => {
                    const selected = currentAnswer?.selectedOption === opt.id

                    return (
                      <label
                        key={opt.id}
                        className={`flex items-center justify-between px-4 py-3 border rounded-lg cursor-pointer transition-colors ${
                          selected
                            ? 'border-teal-500 bg-teal-50'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <span className="text-sm text-gray-800">{opt.text}</span>
                        <input
                          type="radio"
                          name={`q-${currentQuestion?.id}`}
                          checked={selected}
                          onChange={() => handleSelectOption(opt.id)}
                          className="w-4 h-4 accent-teal-600"
                        />
                      </label>
                    )
                  })}
                </div>

                {/* Navigation row */}
                <div className="flex items-center gap-3 mt-7">
                  {/* Mark for Review */}
                  <button
                    onClick={handleMarkForReview}
                    className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
                      isMarked
                        ? 'bg-purple-700 text-white hover:bg-purple-800'
                        : 'bg-purple-600 text-white hover:bg-purple-700'
                    }`}
                  >
                    {isMarked ? 'Unmark Review' : 'Mark for review'}
                  </button>

                  {/* Previous */}
                  <button
                    onClick={prevQuestion}
                    disabled={currentQuestionIndex === 0}
                    className="flex-1 py-2.5 text-sm font-semibold rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Previous
                  </button>

                  {/* Next */}
                  <button
                    onClick={nextQuestion}
                    disabled={currentQuestionIndex === questions.length - 1}
                    className="flex-1 py-2.5 text-sm font-semibold rounded-lg bg-gray-900 text-white hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Next
                  </button>
                </div>

                {/* Submit on last question */}
                {currentQuestionIndex === questions.length - 1 && (
                  <button
                    onClick={() => setShowSubmitConfirm(true)}
                    className="w-full mt-4 py-3 bg-teal-600 text-white text-sm font-bold rounded-lg hover:bg-teal-700 transition-colors"
                  >
                    Submit Test
                  </button>
                )}
              </div>

              {/* ── Right: Question Grid + Timer ─────────────────────── */}
              <div className="w-full lg:w-72 px-4 py-5">
                {/* Timer row */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    Question No. Sheet:
                  </span>
                  <div className="flex items-center gap-1.5 text-sm font-bold text-gray-800">
                    <span className="text-amber-500">⏱</span>
                    <Timer onTimeUp={handleSubmitTest} />
                  </div>
                </div>

                {/* Grid */}
                <QuestionGrid />

              </div>
            </div>
          </div>
        </main>
      </div>

      {/* ── Comprehensive Paragraph Modal ───────────────────────────────────── */}
      {showParagraph && (
        <ComprehensiveParagraphModal
          description={testDetails?.description || ''}
          onClose={() => setShowParagraph(false)}
        />
      )}

      {/* ── Submit Confirmation Modal ────────────────────────────────────────── */}
      {showSubmitConfirm && (
        <SubmitConfirmModal
          submitting={submitting}
          onCancel={() => setShowSubmitConfirm(false)}
          onConfirm={handleSubmitTest}
        />
      )}
    </PrivateRoute>
  )
}