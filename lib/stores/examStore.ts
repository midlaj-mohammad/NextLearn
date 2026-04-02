import { create } from 'zustand'

interface Question {
  id: number
  question: string
 options: {
  id: string
  text: string
}[]
  image?: string
}

interface TestDetails {
  totalQuestions: number
  totalMarks: number
  testDuration: number
  testName: string
  description?: string
}

interface Answer {
  questionId: number
  selectedOption: any | null
  isMarkedForReview: boolean
  isAnswered: boolean
  isSkipped?: boolean
}

interface ExamState {
  testDetails: TestDetails | null
  questions: Question[]
  answers: Map<number, Answer>
  currentQuestionIndex: number
  testStarted: boolean
  testCompleted: boolean
  timeRemaining: number
  
  setTestDetails: (details: TestDetails) => void
  setQuestions: (questions: Question[]) => void
  startTest: () => void
  endTest: () => void
  selectAnswer: (questionId: number, option: string) => void
  markForReview: (questionId: number) => void
  unmarkForReview: (questionId: number) => void
  nextQuestion: () => void
  prevQuestion: () => void
  goToQuestion: (index: number) => void
  setTimeRemaining: (time: number) => void
  getAnswer: (questionId: number) => Answer | undefined
  getAnswersForSubmission: () => object
  resetExam: () => void
}

export const useExamStore = create<ExamState>((set, get) => ({
  testDetails: null,
  questions: [],
  answers: new Map(),
  currentQuestionIndex: 0,
  testStarted: false,
  testCompleted: false,
  timeRemaining: 0,
  
  setTestDetails: (details) => set({ testDetails: details, timeRemaining: details.testDuration * 60 }),
  setQuestions: (questions) => set({ questions }),
  
  startTest: () => set({ testStarted: true }),
  endTest: () => set({ testStarted: false, testCompleted: true }),
  
  selectAnswer: (questionId, option) => {
    const { answers } = get()
    const newAnswers = new Map(answers)
    newAnswers.set(questionId, {
      questionId,
      selectedOption: option,
      isMarkedForReview: newAnswers.get(questionId)?.isMarkedForReview ?? false,
      isAnswered: true,
    })
    set({ answers: newAnswers })
  },
  
  markForReview: (questionId) => {
    const { answers } = get()
    const newAnswers = new Map(answers)
    const existing = newAnswers.get(questionId)
    newAnswers.set(questionId, {
      questionId,
      selectedOption: existing?.selectedOption ?? null,
      isMarkedForReview: true,
      isAnswered: existing?.isAnswered ?? false,
    })
    set({ answers: newAnswers })
  },
  
  unmarkForReview: (questionId) => {
    const { answers } = get()
    const newAnswers = new Map(answers)
    const existing = newAnswers.get(questionId)
    newAnswers.set(questionId, {
      questionId,
      selectedOption: existing?.selectedOption ?? null,
      isMarkedForReview: false,
      isAnswered: existing?.isAnswered ?? false,
    })
    set({ answers: newAnswers })
  },
  
  nextQuestion: () => {
    const { currentQuestionIndex, questions, answers } = get()
    if (currentQuestionIndex < questions.length - 1) {
      const currentQuestion = questions[currentQuestionIndex]
      const currentAnswer = answers.get(currentQuestion.id)
      
      // Mark as skipped if not answered
      if (!currentAnswer?.isAnswered) {
        const newAnswers = new Map(answers)
        newAnswers.set(currentQuestion.id, {
          questionId: currentQuestion.id,
          selectedOption: null,
          isMarkedForReview: currentAnswer?.isMarkedForReview ?? false,
          isAnswered: false,
          isSkipped: true,
        })
        set({ answers: newAnswers, currentQuestionIndex: currentQuestionIndex + 1 })
      } else {
        set({ currentQuestionIndex: currentQuestionIndex + 1 })
      }
    }
  },
  
  prevQuestion: () => {
    const { currentQuestionIndex } = get()
    if (currentQuestionIndex > 0) {
      set({ currentQuestionIndex: currentQuestionIndex - 1 })
    }
  },
  
  goToQuestion: (index) => {
    const { questions } = get()
    if (index >= 0 && index < questions.length) {
      set({ currentQuestionIndex: index })
    }
  },
  
  setTimeRemaining: (time) => set({ timeRemaining: time }),
  
  getAnswer: (questionId) => {
    const { answers } = get()
    return answers.get(questionId)
  },
  
  getAnswersForSubmission: () => {
  const { answers } = get()

  return Object.fromEntries(
    Array.from(answers.values()).map((answer) => [
      `question_${answer.questionId}`,
      answer.selectedOption,
    ])
  )
},
  resetExam: () => set({
    testDetails: null,
    questions: [],
    answers: new Map(),
    currentQuestionIndex: 0,
    testStarted: false,
    testCompleted: false,
    timeRemaining: 0,
  }),
}))
