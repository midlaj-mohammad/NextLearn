'use client'

import { useExamStore } from '@/lib/stores/examStore'

export function QuestionGrid() {
  const { questions, answers, currentQuestionIndex, goToQuestion } = useExamStore()

  const getButtonClass = (index: number) => {
    const answer = answers.get(questions[index].id)
    const isCurrentQuestion = index === currentQuestionIndex
    
    let baseClass = 'w-10 h-10 rounded-lg font-semibold transition-all hover:scale-110 '
    
    if (isCurrentQuestion) {
      return baseClass + 'ring-2 ring-offset-2 ring-teal-500 bg-teal-600 text-white'
    }
    
    if (answer?.isMarkedForReview && answer?.isAnswered) {
      return baseClass + 'bg-purple-100 text-purple-700 border-2 border-purple-400'
    }
    
    if (answer?.isMarkedForReview && !answer?.isAnswered) {
      return baseClass + 'bg-yellow-100 text-yellow-700 border-2 border-yellow-400'
    }
    
    if (answer?.isSkipped) {
      return baseClass + 'bg-red-100 text-red-700 border-2 border-red-400'
    }
    
    if (answer?.isAnswered) {
      return baseClass + 'bg-green-100 text-green-700 border-2 border-green-400'
    }
    
    return baseClass + 'bg-gray-100 text-gray-700 border-2 border-gray-300'
  }

  return (
    <div className="bg-white rounded-lg p-6 sticky top-24">
      <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">
        Question No. Sheet:
      </h3>
      <div className="grid grid-cols-5 gap-2">
        {questions.map((question, index) => (
          <button
            key={index}
            onClick={() => goToQuestion(index)}
            className={getButtonClass(index)}
            title={`Question ${index + 1}`}
          >
            {index + 1}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 space-y-2 text-xs border-t border-gray-200 pt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-100 border-2 border-green-400 rounded"></div>
          <span className="text-gray-600">Answered</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-100 border-2 border-red-400 rounded"></div>
          <span className="text-gray-600">Skipped</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-100 border-2 border-yellow-400 rounded"></div>
          <span className="text-gray-600">Marked For Review</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-purple-100 border-2 border-purple-400 rounded"></div>
          <span className="text-gray-600">Answered & Reviewed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-100 border-2 border-gray-300 rounded"></div>
          <span className="text-gray-600">Not Visited</span>
        </div>
      </div>
    </div>
  )
}
