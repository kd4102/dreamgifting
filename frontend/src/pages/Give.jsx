import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { actions, FEE_RATE, inr, useDb } from '../lib/store'
import NotFound from './NotFound'

const designs = [
  { id: 'marigold', name: 'Marigold', cls: 'from-amber-400 to-orange-600' },
  { id: 'peacock', name: 'Peacock', cls: 'from-teal-500 to-royal' },
  { id: 'lotus', name: 'Lotus', cls: 'from-rose to-royal' },
]
const presets = [101, 501, 1001, 2101]

export default function Give() {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const db = useDb()
  const ev = db.events.find((e) => e.slug === slug)
  const [dreamId, setDreamId] = useState(params.get('dream') ?? '')
  const [design, setDesign] = useState('lotus')
  const [amount, setAmount] = useState(501)
  const [message, setMessage] = useState('')
  const [name, setName] = useState('')
  const [anonymous, setAnonymous] = useState(false)
  const [outcome, setOutcome] = useState('success')
  if (!ev) return <NotFound />

  const fee = Math.round(amount * FEE_RATE)
  const valid = amount >= 1
  const d = designs.find((x) => x.id === design)

  const pay = (e) => {
    e.preventDefault()
    const id = actions.contribute({ event: ev, dreamId: dreamId || null, amount, name, anonymous, message, design, outcome })
    navigate(`/e/${ev.slug}/result/${id}`)
  }

  return (
    <main className="mx-auto grid max-w-5xl gap-10 px-5 py-12 md:grid-cols-2">
      <form onSubmit={pay} className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Send a Shagun to {ev.name}</h1>
          <Link to={`/e/${ev.slug}`} className="text-sm text-royal underline">Back to the event</Link>
        </div>

        <fieldset>
          <legend className="mb-2 font-semibold">Choose an envelope</legend>
          <div className="flex gap-3">
            {designs.map((x) => (
              <label key={x.id} className={`flex-1 cursor-pointer rounded-xl border-2 p-2 text-center text-sm ${design === x.id ? 'border-royal' : 'border-transparent bg-white'}`}>
                <input type="radio" name="design" className="sr-only" checked={design === x.id} onChange={() => setDesign(x.id)} />
                <span className={`mb-1 block h-8 rounded-lg bg-gradient-to-br ${x.cls}`} />{x.name}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="dream" className="mb-1 block font-semibold">Which dream?</label>
          <select id="dream" className="field" value={dreamId} onChange={(e) => setDreamId(e.target.value)}>
            <option value="">Wherever it's needed most</option>
            {ev.dreams.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}
          </select>
        </div>

        <fieldset>
          <legend className="mb-2 font-semibold">Amount</legend>
          <div className="flex flex-wrap gap-2">
            {presets.map((p) => (
              <button key={p} type="button" aria-pressed={amount === p} onClick={() => setAmount(p)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold ${amount === p ? 'border-royal bg-royal text-white' : 'border-ink/20 bg-white'}`}>{inr(p)}</button>
            ))}
            <input type="number" min={1} max={500000} aria-label="Custom amount in rupees" className="field !w-32" value={amount}
              onChange={(e) => setAmount(Math.max(0, Math.floor(Number(e.target.value))))} />
          </div>
        </fieldset>

        <div>
          <label htmlFor="msg" className="mb-1 block font-semibold">Your blessing (optional)</label>
          <textarea id="msg" rows={3} maxLength={500} className="field" value={message} onChange={(e) => setMessage(e.target.value)} />
          <p className="mt-1 text-xs text-ink/70">Shown on the Memory Wall only after the hosts approve it.</p>
        </div>

        <div>
          <label htmlFor="nm" className="mb-1 block font-semibold">Your name</label>
          <input id="nm" className="field" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} />
          <label className="mt-2 flex items-center gap-2 text-sm">
            <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} /> Keep my name private on the public page
          </label>
        </div>

        <div className="rounded-xl bg-royal-tint p-4 text-sm">
          <div className="flex justify-between"><span>Your Shagun</span><span>{inr(amount)}</span></div>
          <div className="flex justify-between"><span>Platform fee ({FEE_RATE * 100}%, simulated)</span><span>{inr(fee)}</span></div>
          <div className="mt-1 flex justify-between border-t border-ink/10 pt-1 font-bold"><span>Total</span><span>{inr(amount + fee)}</span></div>
        </div>

        <div className="rounded-xl border border-dashed border-gold-deep p-4 text-sm">
          <label htmlFor="out" className="font-semibold">Test mode: simulate the payment result</label>
          <select id="out" className="field mt-2" value={outcome} onChange={(e) => setOutcome(e.target.value)}>
            <option value="success">Succeeds</option><option value="failed">Fails</option><option value="pending">Stays pending</option>
          </select>
          <p className="mt-2 text-xs text-ink/70">No real payment is made. Only a successful result adds to a dream's progress.</p>
        </div>

        <button className="btn-primary w-full" disabled={!valid}>Pay {inr(amount + fee)} (simulated)</button>
      </form>

      <aside aria-label="Envelope preview" className="md:sticky md:top-24 md:self-start">
        <div className={`rounded-3xl bg-gradient-to-br ${d.cls} p-6 text-white shadow-xl`}>
          <p className="text-sm">A Shagun for {ev.name}</p>
          <p className="mt-6 font-display text-5xl font-bold">{inr(amount)}</p>
          <p className="mt-1 text-sm">{dreamId ? `towards ${ev.dreams.find((x) => x.id === dreamId)?.title}` : 'wherever it\'s needed most'}</p>
          <p className="mt-6 min-h-[3rem] font-display italic">{message || 'Your blessing appears here.'}</p>
          <p className="mt-3 text-sm">{anonymous ? 'With love, a friend' : `With love, ${name || 'you'}`}</p>
        </div>
      </aside>
    </main>
  )
}
