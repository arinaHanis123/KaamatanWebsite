import { useMemo, useState } from 'react'
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react'
import questions from '../../data/sumazauQuestions'
import '../../App.css'

const OPTIONS = [
  { label: 'True', value: true },
  { label: 'False', value: false },
]

export default function SumazauQuiz() {
  const quizQuestions = useMemo(() => {
    return [...questions].sort(() => Math.random() - 0.5).slice(0, 7)
  }, [])

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [quizFinished, setQuizFinished] = useState(false)

  const current = quizQuestions[currentQuestion]
  const progress = Math.round(((currentQuestion + (quizFinished ? 1 : 0)) / quizQuestions.length) * 100)

  const handleAnswer = (answer) => {
    if (selected !== null) return

    setSelected(answer)

    if (answer === current.answer) {
      setScore((prev) => prev + 1)
    }

    setShowExplanation(true)
  }

  const nextQuestion = () => {
    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion(currentQuestion + 1)
      setSelected(null)
      setShowExplanation(false)
    } else {
      setQuizFinished(true)
    }
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setScore(0)
    setSelected(null)
    setShowExplanation(false)
    setQuizFinished(false)
  }

  if (quizFinished) {
    return (
      <div className="site-container max-w-3xl">
        <div className="card border border-neutral-200 bg-white shadow-xl">
          <div className="card-body items-center text-center">
            <Sparkles className="h-10 w-10 text-[#4A5F3F]" />
            <h2 className="card-title text-3xl text-[#3B4A2F]">Quiz Complete!</h2>
            <div
              className="radial-progress text-[#4A5F3F]"
              style={{ '--value': Math.round((score / quizQuestions.length) * 100), '--size': '6rem' }}
              role="progressbar"
            >
              {score}/{quizQuestions.length}
            </div>

            <div
              className={`alert mt-4 ${
                score >= 6 ? 'alert-success' : score >= 4 ? 'alert-info' : 'alert-warning'
              }`}
            >
              {score >= 6 && 'Excellent! You are a Sumazau expert.'}
              {score >= 4 && score <= 5 && 'Good job! Keep learning about Sabah traditions.'}
              {score <= 3 && 'Keep practicing! Review the sections above and try again.'}
            </div>

            <button type="button" onClick={restartQuiz} className="btn btn-primary rounded-full mt-4">
              <RotateCcw className="mr-2 inline h-4 w-4" /> Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="site-container max-w-4xl">
      <div className="card border border-neutral-200 bg-white shadow-xl">
        <div className="card-body">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="card-title text-[#3B4A2F]">
              Question {currentQuestion + 1} / {quizQuestions.length}
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-600">Score: {score}</span>
              <progress className="progress progress-success w-32" value={progress} max="100" />
            </div>
          </div>

          <p className="text-lg text-[#1F2937]">{current.question}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {OPTIONS.map((opt) => {
              const isChosen = selected === opt.value
              const isCorrect = opt.value === current.answer
              let borderClass = 'hover:border-[#A8B89C]'

              if (showExplanation && isChosen) {
                borderClass = isCorrect ? 'border-emerald-600 bg-[#F0F4EC]' : 'border-red-400 bg-red-50'
              } else if (isChosen) {
                borderClass = 'border-[#4A5F3F] bg-[#F0F4EC]'
              }

              return (
                <button
                  key={opt.label}
                  type="button"
                  disabled={selected !== null}
                  onClick={() => handleAnswer(opt.value)}
                  className={`flex cursor-pointer items-center justify-center gap-3 rounded-xl border p-4 text-base font-semibold transition disabled:cursor-default ${borderClass}`}
                >
                  {opt.label}
                </button>
              )
            })}
          </div>

          {showExplanation && (
            <div className="mt-6">
              <div
                className={`alert py-2 ${
                  selected === current.answer ? 'alert-success' : 'alert-error'
                }`}
              >
                {selected === current.answer ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Correct!
                  </>
                ) : (
                  <>Not quite. The correct answer is {current.answer ? 'True' : 'False'}.</>
                )}
              </div>

              <div className="info-content-box mt-4">
                <h3 className="text-base">Explanation</h3>
                <p className="mt-2 text-[15px] font-medium text-[#374151]">{current.explanation}</p>
              </div>

              <button type="button" className="btn btn-primary rounded-full mt-6" onClick={nextQuestion}>
                {currentQuestion === quizQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                <CheckCircle2 className="ml-2 inline h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
