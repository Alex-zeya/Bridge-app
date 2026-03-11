import { Navigate, useNavigate } from 'react-router-dom'
import MobileFrame from '../components/MobileFrame'
import { getTenMinuteActions } from '../data/supportData'
import { useBridge } from '../context/BridgeContext'

export default function TenMinuteAction() {
  const { selectedOption, stressLevel } = useBridge()
  const navigate = useNavigate()

  if (!selectedOption) {
    return <Navigate to="/check-in" replace />
  }

  const actions = getTenMinuteActions(selectedOption, stressLevel)

  return (
    <MobileFrame
      title="10-minute action"
      subtitle="If everything feels heavy, do only one small action now."
    >
      <ol className="space-y-3">
        {actions.map((action, index) => (
          <li key={action} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-tide text-xs font-extrabold text-calm">
              {index + 1}
            </span>
            <p className="text-sm text-slate-700">{action}</p>
          </li>
        ))}
      </ol>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => navigate('/next-step')}
          className="rounded-2xl bg-calm px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
        >
          Continue
        </button>
        <button
          type="button"
          onClick={() => navigate('/recommendations')}
          className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700"
        >
          Back
        </button>
      </div>
    </MobileFrame>
  )
}
