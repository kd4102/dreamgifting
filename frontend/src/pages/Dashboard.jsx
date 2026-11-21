import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { collected, inr, useDb } from '../lib/store'

export default function Dashboard() {
  const { user } = useAuth()
  const db = useDb()
  const mine = db.events.filter((e) => e.ownerId === user.id)
  const mineIds = new Set(mine.map((e) => e.id))
  const dreams = mine.flatMap((e) => e.dreams)
  const verified = dreams.reduce((s, d) => s + collected(db, d.id), 0)
  const pending = db.memories.filter((m) => mineIds.has(m.eventId) && m.status === 'pending').length
  const stats = [['Events', mine.length], ['Active dreams', dreams.length], ['Verified contributions', inr(verified)], ['Blessings to review', pending]]

  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Hello, {user.fullName.split(' ')[0]}</h1>
        <Link to="/events/new" className="btn-primary"><Plus aria-hidden className="h-4 w-4" /> Create event</Link>
      </div>
      <dl className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map(([k, v]) => <div key={k} className="rounded-2xl bg-white p-5"><dd className="font-display text-2xl font-bold text-royal">{v}</dd><dt className="text-sm text-ink/70">{k}</dt></div>)}
      </dl>

      <h2 className="mt-12 text-2xl font-bold">Your events</h2>
      {mine.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-royal/40 bg-white p-8">
          <p className="font-semibold">You have no events yet</p>
          <p className="mt-1 text-sm text-ink/70">Create one in a couple of minutes, or look at the sample event to see what guests will see.</p>
          <div className="mt-4 flex gap-3"><Link to="/events/new" className="btn-primary">Create event</Link><Link to="/e/rahul-priya" className="btn-ghost">View sample event</Link></div>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-ink/10 rounded-2xl bg-white">
          {mine.map((e) => <li key={e.id}><Link to={`/events/${e.id}`} className="flex justify-between px-5 py-4 hover:bg-royal-tint"><span className="font-semibold">{e.name}</span><span className="text-sm text-ink/70">{e.category} · {e.dreams.length} dreams</span></Link></li>)}
        </ul>
      )}
    </main>
  )
}
