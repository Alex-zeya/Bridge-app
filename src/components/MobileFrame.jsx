export default function MobileFrame({ title, subtitle, children }) {
  return (
    <div className="mx-auto min-h-screen w-full max-w-sm bg-white/90 px-5 pb-8 pt-6 shadow-soft backdrop-blur-sm">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-calm">Bridge</p>
        <h1 className="mt-2 text-2xl font-extrabold text-ink">{title}</h1>
        {subtitle ? <p className="mt-2 text-sm leading-relaxed text-slate-600">{subtitle}</p> : null}
      </header>
      {children}
    </div>
  )
}
