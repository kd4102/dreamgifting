import { useState } from 'react'
import { motion } from 'framer-motion'

// Sample content only. Real envelopes are built in the Shagun designer (Phase 3).
export default function ShagunEnvelope() {
  const [open, setOpen] = useState(false)
  const spring = { type: 'spring', stiffness: 90, damping: 16 }

  return (
    <div className="mx-auto w-full max-w-sm pt-40" style={{ perspective: 1000 }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Close the sample Shagun envelope' : 'Open the sample Shagun envelope'}
        className="relative block h-56 w-full rounded-2xl text-left"
      >
        {/* back of envelope */}
        <div className="absolute inset-0 rounded-2xl bg-royal-dark shadow-xl" />

        {/* the card sliding out */}
        <motion.div
          className="absolute inset-x-5 top-5 z-10 h-44 rounded-xl border border-gold/60 bg-white p-4"
          animate={{ y: open ? -150 : 0 }}
          transition={spring}
        >
          <p className="text-xs font-semibold text-gold-deep">Sample Shagun</p>
          <p className="mt-1 font-display text-xl font-bold text-royal">₹2,101</p>
          <p className="text-xs text-ink/70">towards Honeymoon in Switzerland</p>
          <p className="mt-3 font-display text-sm italic leading-snug text-ink">
            May every mile of this journey be as beautiful as the two of you.
          </p>
          <p className="mt-2 text-xs text-ink/60">With love, Meera Aunty</p>
        </motion.div>

        {/* front pocket: everything except the V at the top */}
        <div
          className="absolute inset-0 z-20 rounded-2xl bg-gradient-to-br from-rose to-royal"
          style={{ clipPath: 'polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)' }}
        />

        {/* flap */}
        <motion.div
          className="absolute inset-x-0 top-0 h-[55%] bg-royal"
          style={{ transformOrigin: 'top', clipPath: 'polygon(0 0, 100% 0, 50% 100%)', zIndex: open ? 5 : 30 }}
          animate={{ rotateX: open ? 180 : 0 }}
          transition={spring}
        />

        {/* wax seal */}
        <motion.span
          aria-hidden="true"
          className="absolute left-1/2 top-[50%] z-40 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold font-display text-sm font-bold text-ink shadow"
          animate={{ opacity: open ? 0 : 1, scale: open ? 0.6 : 1 }}
        >
          DG
        </motion.span>
      </button>
      <p className="mt-5 text-center text-sm text-ink/70">
        {open ? 'Tap the envelope to close it.' : 'Tap the envelope to open a sample Shagun.'}
      </p>
    </div>
  )
}
