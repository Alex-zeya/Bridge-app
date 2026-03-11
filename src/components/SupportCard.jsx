import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SupportCard({ title, description, route, cta }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4">
      <h3 className="text-base font-extrabold text-ink">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{description}</p>
      <Link
        to={route}
        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-calm transition hover:text-teal-700"
      >
        {cta}
        <ArrowRight size={14} />
      </Link>
    </article>
  )
}
