import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { loveContent } from '../data/loveContent'

function getDateParts(timestamp, timeZone) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
  const parts = formatter.formatToParts(new Date(timestamp))
  const pick = (type) => Number(parts.find((p) => p.type === type)?.value || 0)
  return { year: pick('year'), month: pick('month'), day: pick('day') }
}

function getDaysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate()
}

function getMilestone(startDate, now, timeZone) {
  const startMs = new Date(startDate).getTime()
  if (now < startMs) return { isAnniversary: false, months: 0 }

  const start = getDateParts(startMs, timeZone)
  const current = getDateParts(now, timeZone)
  const monthsDiff = (current.year - start.year) * 12 + (current.month - start.month)
  if (monthsDiff < 1) return { isAnniversary: false, months: 0 }

  const lastDay = getDaysInMonth(current.year, current.month)
  const targetDay = Math.min(start.day, lastDay)
  return {
    isAnniversary: current.day === targetDay,
    months: monthsDiff,
  }
}

function getCounterState(startDate, timeZone) {
  const start = new Date(startDate).getTime()
  const now = Date.now()
  const rawDiff = now - start
  const isCountdown = rawDiff < 0
  const diff = Math.abs(rawDiff)

  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / (24 * 3600))
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const milestone = getMilestone(startDate, now, timeZone)

  return { days, hours, minutes, seconds, isCountdown, milestone }
}

function formatMilestoneHeading(months) {
  if (months === 1) return loveContent.counter.firstMonthTitle
  if (months % 12 === 0) {
    const years = months / 12
    return years === 1 ? '¡Feliz primer año, amor!' : `¡Feliz ${years}° aniversario, amor!`
  }
  return `¡Feliz ${months} meses, amor!`
}

function formatMilestoneBody(months) {
  if (months === 1) return loveContent.counter.firstMonthMessage
  if (months % 12 === 0) {
    return 'Otro año juntitos coleccionando recuerdos, risas y momentitos bonitos.'
  }
  return `${months} meses eligiéndonos bonito. Gracias por seguir caminando a mi lado.`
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
  const timezone = loveContent.couple.timezone || 'America/Lima'
  const [counter, setCounter] = useState(() => getCounterState(startDate, timezone))
  const [starRevealed, setStarRevealed] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setCounter(getCounterState(startDate, timezone)), 1000)
    return () => clearInterval(id)
  }, [startDate, timezone])

  const items = [
    { label: loveContent.counter.labels.days, value: counter.days },
    { label: loveContent.counter.labels.hours, value: counter.hours },
    { label: loveContent.counter.labels.minutes, value: counter.minutes },
    { label: loveContent.counter.labels.seconds, value: counter.seconds, highlight: true },
  ]

  const isCountdown = counter.isCountdown
  const eyebrow = isCountdown ? 'Falta poquito' : 'Nuestro tiempo'
  const title = isCountdown ? loveContent.counter.countdownTitle : loveContent.counter.title
  const subtitle = isCountdown ? loveContent.counter.countdownMessage : loveContent.counter.message
  const footerLine = isCountdown
    ? loveContent.counter.countdownFooter
    : '...y contando cada segundito a tu lado.'

  return (
    <section id="contador" className="relative py-20 sm:py-24 px-5 sm:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#100C12] via-[#140E16] to-[#0F0B12]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(84,28,50,0.35)_0%,transparent_60%)]" />
      <div className="absolute top-10 right-[10%] w-40 h-40 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      {/* Hidden special star easter egg */}
      <button
        type="button"
        onClick={() => setStarRevealed((v) => !v)}
        className="absolute top-8 left-[6%] flex h-11 w-11 items-center justify-center text-gold/30 hover:text-gold/80 transition-colors"
        aria-label="Una estrellita"
        title="✦"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l1.8 4.8L18.5 8l-4 3.9 1 5.6-3.5-2.2L8.5 17.5l1-5.6L5.5 8l4.7-1.2L12 2z" />
        </svg>
      </button>

      <div className="relative z-10 max-w-5xl mx-auto">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
        />

        {counter.milestone.isAnniversary && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative mx-auto mb-8 max-w-xl rounded-3xl border border-gold/40 bg-gradient-to-br from-wine/55 via-[#2A1420] to-[#1A0F17] px-6 py-6 text-center shadow-glow overflow-hidden"
          >
            <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent" />
            <div className="flex items-center justify-center gap-2 text-gold mb-2">
              <Sparkles size={16} />
              <Heart size={16} className="fill-blush/70 text-blush" />
              <Sparkles size={16} />
            </div>
            <p className="font-script text-3xl sm:text-4xl text-gold leading-snug" style={{ fontFamily: '"Great Vibes", cursive' }}>
              {formatMilestoneHeading(counter.milestone.months)}
            </p>
            <p className="mt-2 font-body text-base sm:text-lg text-cream/85 leading-relaxed text-pretty">
              {formatMilestoneBody(counter.milestone.months)}
            </p>
          </motion.div>
        )}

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
          {footerLine}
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
