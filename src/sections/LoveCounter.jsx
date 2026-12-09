import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { loveContent } from '../data/loveContent'

function getElapsed(startDate) {
  const start = new Date(startDate).getTime()
  const now = Date.now()
  const diff = Math.max(0, now - start)

  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / (24 * 3600))
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return { days, hours, minutes, seconds }
}

function TimeBox({ value, label, highlight = false }) {
  return (
    <div className={`relative rounded-2xl border px-3 py-4 sm:px-4 sm:py-5 backdrop-blur-sm ${highlight ? 'border-gold/35 bg-wine/25' : 'border-white/10 bg-white/[0.03]'}`}>
      <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="font-display text-3xl sm:text-4xl md:text-5xl text-cream tabular-nums tracking-tight">
        {String(value).padStart(2, '0')}
      </div>
      <div className="mt-2 font-body text-[11px] sm:text-xs tracking-[0.22em] uppercase text-gold/75">
        {label}
      </div>
    </div>
  )
}

export default function LoveCounter() {
  const startDate = loveContent.couple.startDate
  const [elapsed, setElapsed] = useState(() => getElapsed(startDate))
  const [starRevealed, setStarRevealed] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setElapsed(getElapsed(startDate)), 1000)
    return () => clearInterval(id)
  }, [startDate])

  const items = [
    { label: loveContent.counter.labels.days, value: elapsed.days },
    { label: loveContent.counter.labels.hours, value: elapsed.hours },
    { label: loveContent.counter.labels.minutes, value: elapsed.minutes },
    { label: loveContent.counter.labels.seconds, value: elapsed.seconds, highlight: true },
  ]

  return (
    <section id="contador" className="relative py-20 sm:py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#100C12] via-[#140E16] to-[#0F0B12]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(84,28,50,0.35)_0%,transparent_60%)]" />
      <div className="absolute top-10 right-[10%] w-40 h-40 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      {/* Hidden special star easter egg */}
      <button
        type="button"
        onClick={() => setStarRevealed((v) => !v)}
        className="absolute top-10 left-[8%] text-gold/30 hover:text-gold/80 transition-colors p-3"
        aria-label="Una estrellita"
        title="✦"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l1.8 4.8L18.5 8l-4 3.9 1 5.6-3.5-2.2L8.5 17.5l1-5.6L5.5 8l4.7-1.2L12 2z" />
        </svg>
      </button>

      <div className="relative z-10 max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Nuestro tiempo"
          title={loveContent.counter.title}
          subtitle={loveContent.counter.message}
        />

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 md:gap-5 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          {items.map((item) => (
            <TimeBox key={item.label} value={item.value} label={item.label} highlight={item.highlight} />
          ))}
        </motion.div>

        <motion.p
          className="mt-8 text-center font-script text-2xl sm:text-3xl text-blush/75"
          style={{ fontFamily: '"Great Vibes", cursive' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.9 }}
        >
          ...y contando cada segundito a tu lado.
        </motion.p>

        {starRevealed && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 mx-auto max-w-md rounded-2xl border border-gold/20 bg-white/[0.03] px-5 py-4 text-center"
          >
            <p className="font-body text-cream/85 text-base leading-relaxed">
              {loveContent.easterEggs.hiddenStar}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  )
}
