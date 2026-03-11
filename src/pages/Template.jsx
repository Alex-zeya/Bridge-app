import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import MobileFrame from '../components/MobileFrame'
import { useBridge } from '../context/BridgeContext'

const formalTemplate = `Subject: Request for advice on coursework progress\n\nDear Tutor,\n\nI hope you are well. I am currently experiencing academic stress and I am not sure how to prioritise my coursework this week.\n\nCould I ask for brief guidance on the most important next steps I should focus on?\n\nThank you for your support.\n\nBest regards,\n[Your Name]`

const simpleTemplate = `Subject: I need help with my coursework\n\nHi Tutor,\n\nI feel stressed and I am not sure what to do first this week.\n\nCan you please tell me one or two steps I should do now?\n\nThank you.\n\nBest,\n[Your Name]`

export default function Template() {
  const { simpleEnglish } = useBridge()
  const navigate = useNavigate()
  const baseTemplate = useMemo(() => (simpleEnglish ? simpleTemplate : formalTemplate), [simpleEnglish])
  const [message, setMessage] = useState(baseTemplate)
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
      setTimeout(() => navigate('/ten-minute-action'), 350)
    } catch {
      setCopied(false)
    }
  }

  return (
    <MobileFrame
      title="Help request template"
      subtitle="Edit the message if needed, then copy it and move to your next step."
    >
      <p className="mb-3 text-xs font-semibold text-slate-500">
        Current mode: {simpleEnglish ? 'Simple English' : 'Formal English'}
      </p>

      <textarea
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        className="h-72 w-full rounded-2xl border border-slate-300 p-3 text-sm leading-relaxed text-slate-700 outline-none ring-calm focus:ring-2"
      />

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-2xl bg-calm px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
        >
          Copy Template
        </button>
        <button
          type="button"
          onClick={() => navigate('/recommendations')}
          className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700"
        >
          Back
        </button>
      </div>

      {copied ? <p className="mt-3 text-sm font-semibold text-calm">Copied. Opening 10-minute action...</p> : null}
    </MobileFrame>
  )
}
