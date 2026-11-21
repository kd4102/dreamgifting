import { inr } from '../lib/store'

export function Progress({ value, max }) {
  const pct = max ? Math.min(100, Math.round((value / max) * 100)) : 0
  return (
    <div>
      <div className="h-2 overflow-hidden rounded-full bg-ink/10" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-royal" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-xs text-ink/70">{inr(value)} of {inr(max)} ({pct}%)</p>
    </div>
  )
}

export const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export function BlessingForm({ onSubmit }) {
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault()
        const f = new FormData(e.currentTarget)
        onSubmit(f.get('author'), f.get('text')); e.currentTarget.reset()
      }}
    >
      <input name="author" className="field" placeholder="Your name" aria-label="Your name" maxLength={60} />
      <textarea name="text" required className="field" rows={3} maxLength={500} placeholder="Write a blessing or a wish" aria-label="Your blessing" />
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" required className="mt-1" /> I agree to show my message on this event's Memory Wall once the organizer approves it.
      </label>
      <button className="btn-primary" type="submit">Leave a blessing</button>
    </form>
  )
}
