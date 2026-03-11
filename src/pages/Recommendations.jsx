import { Navigate, useNavigate } from 'react-router-dom'
import MobileFrame from '../components/MobileFrame'
import SupportCard from '../components/SupportCard'
import { getRecommendation } from '../data/supportData'
import { useBridge } from '../context/BridgeContext'

export default function Recommendations() {
  const { selectedOption, stressLevel, simpleEnglish, toggleSimpleEnglish, calmMode, toggleCalmMode } = useBridge()
  const navigate = useNavigate()

  if (!selectedOption) {
    return <Navigate to="/check-in" replace />
  }

  if (!stressLevel) {
    return <Navigate to="/stress-meter" replace />
  }

  const recommendation = getRecommendation(selectedOption, stressLevel, simpleEnglish, calmMode)

  return (
    <MobileFrame
      title="Recommended support"
      subtitle="These options match your current situation and give you a practical first step."
    >
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={toggleSimpleEnglish}
          className="rounded-2xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
        >
          {simpleEnglish ? 'Simple English: On' : 'Simple English: Off'}
        </button>
        <button
          type="button"
          onClick={toggleCalmMode}
          className="rounded-2xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
        >
          {calmMode ? 'Calm Mode: On' : 'Calm Mode: Off'}
        </button>
      </div>

      <section className="mt-4 rounded-2xl bg-mint p-4">
        <p className="text-sm font-semibold text-slate-700">Summary</p>
        <p className="mt-1 text-sm text-slate-700">{recommendation.summary}</p>
      </section>

      {calmMode ? (
        <p className="mt-3 text-xs font-semibold text-calm">Calm Mode is active: showing one focused suggestion.</p>
      ) : null}

      <div className="mt-4 space-y-3">
        {recommendation.cards.map((card) => (
          <SupportCard key={card.id} {...card} />
        ))}
      </div>

      <button
        type="button"
        onClick={() => navigate('/ten-minute-action')}
        className="mt-5 w-full rounded-2xl bg-calm px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
      >
        What can I do in 10 minutes?
      </button>

      <button
        type="button"
        onClick={() => navigate('/check-in')}
        className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700"
      >
        Back to Check-in
      </button>
    </MobileFrame>
  )
}
