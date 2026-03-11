import { useNavigate } from 'react-router-dom'
import MobileFrame from '../components/MobileFrame'
import { stressLevels } from '../data/supportData'
import { useBridge } from '../context/BridgeContext'

export default function StressMeter() {
  const navigate = useNavigate()
  const { stressLevel, setStressLevel } = useBridge()

  return (
    <MobileFrame
      title="Stress meter"
      subtitle="How intense is your stress right now? We use this to adjust support style and pace."
    >
      <div className="space-y-3">
        {stressLevels.map((level) => (
          <button
            key={level.id}
            type="button"
            onClick={() => setStressLevel(level.id)}
            className={`w-full rounded-2xl border p-4 text-left transition ${
              stressLevel === level.id
                ? 'border-calm bg-mint'
                : 'border-slate-200 bg-white hover:border-calm/50 hover:bg-mist'
            }`}
          >
            <p className="text-sm font-bold text-ink">{level.title}</p>
            <p className="mt-1 text-sm text-slate-600">{level.description}</p>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => navigate('/recommendations')}
        disabled={!stressLevel}
        className="mt-6 w-full rounded-2xl bg-calm px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        Continue to recommendations
      </button>
    </MobileFrame>
  )
}
