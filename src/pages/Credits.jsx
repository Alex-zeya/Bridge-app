import { Link } from 'react-router-dom'
import MobileFrame from '../components/MobileFrame'

export default function Credits() {
  return (
    <MobileFrame
      title="Closing Credits"
      subtitle="Bridge prototype for HCIDE AE3 Creative Design video submission."
    >
      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
        <p className="text-sm text-slate-700">
          <span className="font-bold text-ink">Team ID:</span> GroupX
        </p>
        <p className="text-sm text-slate-700">
          <span className="font-bold text-ink">Project:</span> Bridge - Support for international students under
          academic stress
        </p>
        <p className="text-sm text-slate-700">
          <span className="font-bold text-ink">Course:</span> Human-Computer Interaction: Design and Evaluation
        </p>
      </section>

      <section className="mt-4 rounded-2xl bg-mist p-4">
        <h2 className="text-sm font-extrabold text-ink">Acknowledgements</h2>
        <ul className="mt-2 space-y-1 text-sm text-slate-700">
          <li>3075577 - Zirui Pan</li>
          <li>3109228 - Junyuan Su</li>
          <li>3075390 - Zeya Wang</li>
          <li>3103902 - XIN YAN</li>
          <li>3136465 - Jiarui Yan</li>
        </ul>
        <p className="mt-2 text-sm text-slate-700">Special thanks to the University of Glasgow for its support.</p>
      </section>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <Link
          to="/"
          className="rounded-2xl bg-calm px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-teal-700"
        >
          Back Home
        </Link>
        <Link
          to="/resources"
          className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700"
        >
          View Resources
        </Link>
      </div>
    </MobileFrame>
  )
}
