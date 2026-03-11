import { useNavigate } from 'react-router-dom'
import MobileFrame from '../components/MobileFrame'
import { useBridge } from '../context/BridgeContext'

const steps = [
  'Send your message to tutor or adviser now.',
  'Add one 25-minute focused study block for today.',
  'Pick one campus support resource if stress remains high.',
]

export default function NextStep() {
  const navigate = useNavigate()
  const { savedForLater, savePlanForLater } = useBridge()

  return (
    <MobileFrame title="Your next step plan" subtitle="You now have a clear action path. Keep it simple and start with step one.">
      <ol className="space-y-3">
        {steps.map((step, index) => (
          <li key={step} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-tide text-xs font-extrabold text-calm">
              {index + 1}
            </span>
            <p className="text-sm text-slate-700">{step}</p>
          </li>
        ))}
      </ol>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="rounded-2xl bg-calm px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
        >
          Back Home
        </button>
        <button
          type="button"
          onClick={() => savePlanForLater(!savedForLater)}
          className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700"
        >
          {savedForLater ? 'Saved' : 'Save for later'}
        </button>
      </div>

      <button
        type="button"
        onClick={() => navigate('/credits')}
        className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700"
      >
        Go to closing credits
      </button>
    </MobileFrame>
  )
}
