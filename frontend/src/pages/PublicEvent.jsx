import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { actions, collected, inr, useDb } from '../lib/store'
import { BlessingForm, Progress, fmtDate } from '../components/ui'
import NotFound from './NotFound'

export default function PublicEvent() {
  const { slug } = useParams()
  const db = useDb()
  const [sent, setSent] = useState(false)
  const ev = db.events.find((e) => e.slug === slug)
  if (!ev) return <NotFound />
  const memories = db.memories.filter((m) => m.eventId === ev.id && m.status === 'approved')
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(`Join us in celebrating ${ev.name}: ${location.href}`)}`

  return (
    <main>
      <header className="bg-gradient-to-br from-royal via-royal-dark to-rose-deep px-5 py-16 text-center text-white">
        <p className="text-sm">{ev.category} · {fmtDate(ev.date)}</p>
        <h1 className="mx-auto mt-3 max-w-3xl text-5xl font-bold sm:text-6xl">{ev.name}</h1>
        {ev.tagline && <p className="mt-3 font-display text-xl italic">{ev.tagline}</p>}
        <p className="mx-auto mt-6 max-w-xl leading-relaxed text-white/90">{ev.description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to={`/e/${ev.slug}/give`} className="btn bg-white text-royal hover:bg-royal-tint">Send a Shagun</Link>
          <a href={shareUrl} target="_blank" rel="noreferrer" className="btn border border-white/60 text-white hover:bg-white/10">
            <MessageCircle aria-hidden className="h-4 w-4" /> Share on WhatsApp
          </a>
        </div>
        <p className="mt-4 text-xs text-white/80">No pressure to give. You can leave a blessing below for free.</p>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold">Our dreams</h2>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
          {ev.dreams.map((d) => (
            <li key={d.id} className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6">
              <h3 className="text-xl font-bold">{d.title}</h3>
              <p className="mt-1 flex-1 text-sm text-ink/75">{d.description}</p>
              <div className="mt-4">
                {ev.showTargets ? <Progress value={collected(db, d.id)} max={d.target} /> : <p className="text-xs text-ink/70">Goal hidden by the hosts</p>}
              </div>
              <Link to={`/e/${ev.slug}/give?dream=${d.id}`} className="btn-ghost mt-4 self-start">Contribute to this dream</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-royal-tint py-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Memory Wall</h2>
            {memories.length === 0 && <p className="mt-4 text-ink/70">No blessings yet. Be the first to write one.</p>}
            <ul className="mt-5 space-y-4">
              {memories.map((m) => (
                <li key={m.id} className="rounded-2xl bg-white p-5">
                  <p className="font-display italic leading-snug">“{m.text}”</p>
                  <p className="mt-2 text-sm font-semibold text-royal">{m.author}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Leave a blessing</h2>
            <p className="mb-4 mt-1 text-sm text-ink/70">Free. The hosts approve messages before they appear.</p>
            {sent
              ? <p role="status" className="rounded-xl bg-white p-4 text-sm">Thank you. Your blessing will appear once the hosts approve it.</p>
              : <BlessingForm onSubmit={(a, t) => { actions.addMemory(ev.id, a, t); setSent(true) }} />}
          </div>
        </div>
      </section>
    </main>
  )
}
