import { Link } from 'react-router-dom'
import MobileFrame from '../components/MobileFrame'
import { resources } from '../data/supportData'

export default function Resources() {
  return (
    <MobileFrame title="Support resources" subtitle="Browse campus support options and choose one practical next contact.">
      <div className="space-y-4">
        {resources.map((group) => (
          <section key={group.group} className="rounded-2xl border border-slate-200 bg-white p-4">
            <h2 className="text-sm font-extrabold text-ink">{group.group}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <Link
        to="/"
        className="mt-5 block rounded-2xl border border-slate-300 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700"
      >
        Back Home
      </Link>
    </MobileFrame>
  )
}
