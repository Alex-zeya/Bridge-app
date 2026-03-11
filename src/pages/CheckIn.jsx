import { useNavigate } from 'react-router-dom'
import MobileFrame from '../components/MobileFrame'
import OptionCard from '../components/OptionCard'
import { checkInOptions } from '../data/supportData'
import { useBridge } from '../context/BridgeContext'

export default function CheckIn() {
  const { selectedOption, selectOption } = useBridge()
  const navigate = useNavigate()

  return (
    <MobileFrame title="What is hardest right now?" subtitle="Choose one option or use quick guidance if you are unsure.">
      <div className="space-y-3">
        {checkInOptions.map((option) => (
          <OptionCard
            key={option.id}
            title={option.title}
            description={option.description}
            selected={selectedOption === option.id}
            onClick={() => selectOption(option.id)}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => navigate('/stress-meter')}
        disabled={!selectedOption}
        className="mt-6 w-full rounded-2xl bg-calm px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        Continue
      </button>

      <button
        type="button"
        onClick={() => navigate('/quick-guide')}
        className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700"
      >
        I do not know what I need
      </button>
    </MobileFrame>
  )
}
