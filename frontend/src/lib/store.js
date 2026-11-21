// DEVELOPMENT MOCK: browser-local data so the UI works before the backend exists.
// Phase 2 replaces this file with real API calls. Payments here are simulated; no money moves.
import { useMemo, useSyncExternalStore } from 'react'

const KEY = 'dg_mock_v1'
export const FEE_RATE = 0.02
export const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`
export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const seed = {
  events: [{
    id: 'demo', slug: 'rahul-priya', ownerId: 'sample', sample: true, category: 'Wedding',
    name: 'Rahul ❤️ Priya', tagline: 'Two hearts, one beautiful journey.', date: '2027-02-15',
    description: 'Our presence together is the greatest gift. But if you wish to contribute, help us turn our dreams into memories.',
    showTargets: true,
    dreams: [
      { id: 'd1', title: 'Honeymoon in Switzerland', description: 'Ten days of lakes, trains and mountain air.', target: 200000 },
      { id: 'd2', title: 'Our First Home', description: 'A deposit for the flat we keep visiting on weekends.', target: 150000 },
      { id: 'd3', title: 'Dream Vacation', description: 'A long trip with both families, someday soon.', target: 50000 },
      { id: 'd4', title: 'New Furniture', description: 'A sofa we can both fit on, finally.', target: 75000 },
    ],
  }],
  contributions: [
    { id: 's1', eventId: 'demo', dreamId: 'd1', amount: 45000, status: 'success', name: 'Sample guests', anonymous: false },
    { id: 's2', eventId: 'demo', dreamId: 'd2', amount: 20000, status: 'success', name: 'Sample guests', anonymous: false },
  ],
  memories: [
    { id: 'm1', eventId: 'demo', author: 'Meera Aunty', text: 'May every mile of this journey be as beautiful as the two of you.', status: 'approved' },
  ],
}

const read = () => localStorage.getItem(KEY)
if (!read()) localStorage.setItem(KEY, JSON.stringify(seed))
const listeners = new Set()
const subscribe = (cb) => {
  listeners.add(cb); window.addEventListener('storage', cb)
  return () => { listeners.delete(cb); window.removeEventListener('storage', cb) }
}
const mutate = (fn) => {
  const s = JSON.parse(read()); const out = fn(s)
  localStorage.setItem(KEY, JSON.stringify(s)); listeners.forEach((l) => l()); return out
}

export const useDb = () => { const raw = useSyncExternalStore(subscribe, read); return useMemo(() => JSON.parse(raw), [raw]) }
// Only successful (verified) contributions count toward progress.
export const collected = (db, dreamId) =>
  db.contributions.filter((c) => c.dreamId === dreamId && c.status === 'success').reduce((s, c) => s + c.amount, 0)

export const actions = {
  createEvent(ownerId, data) {
    return mutate((s) => {
      if (s.events.some((e) => e.slug === data.slug)) throw new Error('That link is already taken. Try another.')
      const ev = { ...data, id: crypto.randomUUID(), ownerId, showTargets: true,
        dreams: data.dreams.map((d) => ({ ...d, id: crypto.randomUUID(), target: Number(d.target) || 0 })) }
      s.events.push(ev); return ev
    })
  },
  addMemory(eventId, author, text) {
    mutate((s) => { s.memories.push({ id: crypto.randomUUID(), eventId, author: author || 'A friend', text, status: 'pending' }) })
  },
  setMemoryStatus(id, status) { mutate((s) => { s.memories.find((m) => m.id === id).status = status }) },
  contribute({ event, dreamId, amount, name, anonymous, message, design, outcome }) {
    return mutate((s) => {
      const id = crypto.randomUUID()
      s.contributions.push({ id, eventId: event.id, dreamId, amount, fee: Math.round(amount * FEE_RATE),
        name, anonymous, message, design, status: outcome, createdAt: Date.now() })
      if (message?.trim() && outcome === 'success')
        s.memories.push({ id: crypto.randomUUID(), eventId: event.id, author: anonymous ? 'Anonymous' : name || 'A friend', text: message, status: 'pending' })
      return id
    })
  },
}
