'use client'

import { useExamStore } from '@/lib/stores/examStore'
import Image from 'next/image'
import { Bookmark, BookmarkCheck } from 'lucide-react'

interface QuestionViewerProps {
  currentQuestionIndex: number
}

export function QuestionViewer({ currentQuestionIndex }: QuestionViewerProps) {
  const { questions, answers, selectAnswer, markForReview, unmarkForReview } = useExamStore()
  
  const question = questions[currentQuestionIndex]
  const answer = answers.get(question.id)
  const isMarkedForReview = answer?.isMarkedForReview ?? false

  const options = ['a', 'b', 'c', 'd'] as const

  const handleToggleReview = () => {
    if (isMarkedForReview) {
      unmarkForReview(question.id)
    } else {
      markForReview(question.id)
    }
  }

  return (
    <div className="space-y-6">
      {/* Question Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
          <p className="text-sm text-gray-600">
            Question <span className="font-bold text-gray-900">{currentQuestionIndex + 1}</span>/{questions.length}
          </p>
          <h2 className="text-xl font-bold text-gray-900 mt-2 leading-relaxed">
            {question.question}
          </h2>
        </div>
        <button
          onClick={handleToggleReview}
          className={`p-3 rounded-lg transition-all flex-shrink-0 ml-4 ${
            isMarkedForReview
              ? 'bg-yellow-50 text-yellow-600 hover:bg-yellow-100'
              : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
          }`}
          title={isMarkedForReview ? 'Marked for review' : 'Mark for review'}
        >
          {isMarkedForReview ? (
            <BookmarkCheck className="w-5 h-5" />
          ) : (
            <Bookmark className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Question Image */}
      {question.image && (
        <div className="relative w-full h-64 bg-gray-100 rounded-lg overflow-hidden">
          <Image
            src={question.image}
            alt="Question"
            fill
            className="object-cover"
          />
        </div>
      )}

      {/* Answer Options */}
      <div className="space-y-3">
        <p className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
          Choose the answer:
        </p>
        <div className="space-y-2">
          {options.map((option) => {
            const isSelected = answer?.selectedOption === option
            return (
              <label
                key={option}
                className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  isSelected
                    ? 'border-teal-500 bg-teal-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="answer"
                  value={option}
                  checked={isSelected}
                  onChange={() => selectAnswer(question.id, option)}
                  className="w-5 h-5 text-teal-600 accent-teal-600"
                />
                <span className="ml-4 flex-1">
                  <span className="font-bold text-gray-900 mr-3">
                    {option.toUpperCase()}.
                  </span>
                  <span className="text-gray-700">
                    {question.options[option]}
                  </span>
                </span>
              </label>
            )
          })}
        </div>
      </div>
    </div>
  )
}
