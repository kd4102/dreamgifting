import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, Clock, XCircle } from 'lucide-react'
import { inr, useDb } from '../lib/store'
import NotFound from './NotFound'

export default function Result() {
  const { slug, id } = useParams()
  const db = useDb()
  const ev = db.events.find((e) => e.slug === slug)
  const c = db.contributions.find((x) => x.id === id)
  if (!ev || !c) return <NotFound />

  const view = {
    success: { Icon: CheckCircle2, tone: 'text-royal', title: 'Your Shagun is on its way', text: `${inr(c.amount)} was added to ${ev.name}'s dreams. Thank you for being part of them.` },
    failed: { Icon: XCircle, tone: 'text-rose-deep', title: 'The payment didn\'t go through', text: 'Nothing was charged and nothing was added. You can try again.' },
    pending: { Icon: Clock, tone: 'text-gold-deep', title: 'Your payment is still pending', text: 'It will count toward the dream only once it is confirmed.' },
  }[c.status]

  return (
    <main className="mx-auto max-w-md px-5 py-20 text-center">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <view.Icon aria-hidden className={`mx-auto h-16 w-16 ${view.tone}`} />
      </motion.div>
      <h1 role="status" className="mt-5 text-3xl font-bold">{view.title}</h1>
      <p className="mt-3 text-ink/75">{view.text}</p>
      <p className="mt-2 text-xs text-ink/60">Simulated payment. Reference {c.id.slice(0, 8)}.</p>
      <div className="mt-8 flex justify-center gap-3">
        {c.status !== 'success' && <Link to={`/e/${ev.slug}/give`} className="btn-primary">Try again</Link>}
        <Link to={`/e/${ev.slug}`} className="btn-ghost">Back to the event</Link>
      </div>
    </main>
  )
}
