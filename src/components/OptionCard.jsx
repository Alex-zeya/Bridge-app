export default function OptionCard({ title, description, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-2xl border p-4 text-left transition ${
        selected ? 'border-calm bg-mint' : 'border-slate-200 bg-white hover:border-calm/50 hover:bg-mist'
      }`}
    >
      <p className="text-sm font-bold text-ink">{title}</p>
      <p className="mt-1 text-sm text-slate-600">{description}</p>
    </button>
  )
}
