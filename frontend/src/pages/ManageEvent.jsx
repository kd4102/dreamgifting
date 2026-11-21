import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, Copy, EyeOff } from 'lucide-react'
import { actions, collected, inr, useDb } from '../lib/store'
import { Progress } from '../components/ui'
import NotFound from './NotFound'

export default function ManageEvent() {
  const { id } = useParams()
  const db = useDb()
  const [copied, setCopied] = useState(false)
  const ev = db.events.find((e) => e.id === id)
  if (!ev) return <NotFound />
  const url = `${location.origin}/e/${ev.slug}`
  const memories = db.memories.filter((m) => m.eventId === ev.id)
  const contributions = db.contributions.filter((c) => c.eventId === ev.id)

  return (
    <main className="mx-auto max-w-4xl px-5 py-12">
      <Link to="/dashboard" className="text-sm text-royal underline">All events</Link>
      <h1 className="mt-2 text-3xl font-bold">{ev.name}</h1>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <code className="rounded-lg bg-white px-3 py-2 text-sm">{url}</code>
        <button className="btn-ghost !py-2" onClick={async () => { await navigator.clipboard.writeText(url); setCopied(true) }}>
          <Copy aria-hidden className="h-4 w-4" /> {copied ? 'Copied' : 'Copy link'}
        </button>
        <Link to={`/e/${ev.slug}`} className="btn-primary !py-2">View public page</Link>
      </div>

      <h2 className="mt-10 text-2xl font-bold">Dreams</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {ev.dreams.map((d) => <li key={d.id} className="rounded-2xl bg-white p-5"><p className="mb-2 font-display text-lg font-bold">{d.title}</p><Progress value={collected(db, d.id)} max={d.target} /></li>)}
      </ul>

      <h2 className="mt-10 text-2xl font-bold">Contributions</h2>
      {contributions.length === 0 ? <p className="mt-3 text-ink/70">No contributions yet. Share your link to get started.</p> : (
        <ul className="mt-4 divide-y divide-ink/10 rounded-2xl bg-white">
          {contributions.map((c) => (
            <li key={c.id} className="flex justify-between px-5 py-3 text-sm">
              <span>{c.name || 'A guest'}{c.anonymous && ' (private)'}</span>
              <span>{inr(c.amount)} · <span className={c.status === 'success' ? 'text-royal' : 'text-ink/60'}>{c.status}</span></span>
            </li>
          ))}
        </ul>
      )}

      <h2 className="mt-10 text-2xl font-bold">Memory Wall moderation</h2>
      {memories.length === 0 ? <p className="mt-3 text-ink/70">Blessings from guests will appear here for your approval.</p> : (
        <ul className="mt-4 space-y-3">
          {memories.map((m) => (
            <li key={m.id} className="rounded-2xl bg-white p-4">
              <p className="font-display italic">“{m.text}”</p>
              <p className="mt-1 text-sm text-ink/70">{m.author} · {m.status}</p>
              <div className="mt-3 flex gap-2">
                <button className="btn-primary !px-4 !py-1.5" disabled={m.status === 'approved'} onClick={() => actions.setMemoryStatus(m.id, 'approved')}><Check aria-hidden className="h-4 w-4" /> Approve</button>
                <button className="btn-ghost !px-4 !py-1.5" disabled={m.status === 'hidden'} onClick={() => actions.setMemoryStatus(m.id, 'hidden')}><EyeOff aria-hidden className="h-4 w-4" /> Hide</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
