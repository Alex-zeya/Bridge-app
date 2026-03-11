import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import MobileFrame from '../components/MobileFrame'
import { unknownNeedQuestions, resolveUnknownNeed } from '../data/supportData'
import { useBridge } from '../context/BridgeContext'

export default function QuickGuide() {
  const navigate = useNavigate()
  const { selectOption } = useBridge()
  const [answers, setAnswers] = useState({})

  const allAnswered = useMemo(
    () => unknownNeedQuestions.every((question) => Boolean(answers[question.id])),
    [answers],
  )

  const setAnswer = (questionId, mapsTo) => {
    setAnswers((prev) => ({ ...prev, [questionId]: mapsTo }))
  }

  const handleGetPath = () => {
    const selected = resolveUnknownNeed(Object.values(answers))
    selectOption(selected)
    navigate('/stress-meter')
  }

  return (
    <MobileFrame
      title="I do not know what I need"
      subtitle="Answer three quick questions. We will suggest the best support path for you."
    >
      <div className="space-y-4">
        {unknownNeedQuestions.map((question) => (
          <section key={question.id} className="rounded-2xl border border-slate-200 bg-white p-4">
            <h2 className="text-sm font-bold text-ink">{question.title}</h2>
            <div className="mt-3 space-y-2">
              {question.options.map((option) => (
                <label key={option.label} className="flex cursor-pointer items-start gap-2 text-sm text-slate-700">
                  <input
                    type="radio"
                    name={question.id}
                    checked={answers[question.id] === option.mapsTo}
                    onChange={() => setAnswer(question.id, option.mapsTo)}
                    className="mt-1"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </section>
        ))}
      </div>

      <button
        type="button"
        onClick={handleGetPath}
        disabled={!allAnswered}
        className="mt-5 w-full rounded-2xl bg-calm px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        Get my support path
      </button>
    </MobileFrame>
  )
}
