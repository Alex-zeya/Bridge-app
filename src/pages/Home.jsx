import { HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'
import MobileFrame from '../components/MobileFrame'

export default function Home() {
  return (
    <MobileFrame
      title="Support for international students under academic stress"
      subtitle="Bridge helps you identify your pressure quickly and take one clear next step."
    >
      <section className="rounded-2xl bg-tide p-4">
        <div className="flex items-start gap-3">
          <HeartHandshake className="mt-1 text-calm" size={20} />
          <p className="text-sm leading-relaxed text-slate-700">
            You are not behind. You are carrying a lot. Start with a short check-in, stress meter, and get guided
            support.
          </p>
        </div>
      </section>

      <div className="mt-6 space-y-3">
        <Link
          to="/check-in"
          className="block rounded-2xl bg-calm px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-teal-700"
        >
          Start Check-in
        </Link>
        <Link
          to="/resources"
          className="block rounded-2xl border border-slate-300 bg-white px-4 py-3 text-center text-sm font-bold text-slate-800 transition hover:bg-slate-50"
        >
          Browse Support
        </Link>
        <Link
          to="/credits"
          className="block rounded-2xl border border-transparent px-4 py-2 text-center text-xs font-semibold text-slate-500 underline-offset-2 transition hover:underline"
        >
          View closing credits
        </Link>
      </div>

      <p className="mt-10 text-center text-xs text-slate-500">Team ID: GroupX</p>
    </MobileFrame>
  )
}
