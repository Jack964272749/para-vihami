import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Smile, Eye, Sparkles, Sun, MessageCircleHeart, Home, Gift, Clock, Star, Music } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { loveContent } from '../data/loveContent'

const icons = {
  smile: Smile,
  eye: Eye,
  sparkles: Sparkles,
  heart: Heart,
  sun: Sun,
  kiss: Heart,
  message: MessageCircleHeart,
  home: Home,
  gift: Gift,
  clock: Clock,
  star: Star,
  music: Music,
}

const accents = [
  { bg: 'from-wine/50 to-[#2A1822]', border: 'border-gold/20', icon: 'text-blush' },
  { bg: 'from-[#2A1B1F] to-[#1A1218]', border: 'border-blush/15', icon: 'text-gold' },
  { bg: 'from-[#1E1A22] to-[#2A1820]', border: 'border-gold/15', icon: 'text-blush' },
  { bg: 'from-[#2B1A22] to-[#171218]', border: 'border-white/10', icon: 'text-goldSoft' },
  { bg: 'from-[#321B28] to-[#1A1218]', border: 'border-gold/20', icon: 'text-blush' },
  { bg: 'from-[#1C171C] to-[#2A1822]', border: 'border-blush/15', icon: 'text-gold' },
]

function ReasonCard({ item, index }) {
  const [open, setOpen] = useState(false)
  const Icon = icons[item.icon] || Heart
  const accent = accents[index % accents.length]
  const rotations = [-1.2, 0.8, -0.5, 1, -0.8, 0.6, -1, 0.4, -0.6, 0.9, -0.3, 0.5]
  const rot = rotations[index % rotations.length]

  return (
    <motion.button
      type="button"
      onClick={() => setOpen((v) => !v)}
      className={`group relative text-left rounded-2xl border ${accent.border} bg-gradient-to-br ${accent.bg} p-5 sm:p-6 min-h-[170px] sm:min-h-[190px] overflow-hidden shadow-soft transition-shadow hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.06 }}
      whileHover={{ y: -3, rotate: 0 }}
      style={{ rotate: `${rot}deg` }}
      aria-expanded={open}
      aria-label={`${item.title}. Toca para ${open ? 'ocultar' : 'ver'} el mensaje`}
    >
      <div className="absolute top-0 right-0 w-28 h-28 bg-gold/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-blush/5 rounded-full blur-2xl pointer-events-none" />
      
      <div className="relative h-full flex flex-col">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className={`flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.04] border border-white/10 ${accent.icon}`}>
            <Icon size={20} />
          </div>
          <span className="font-body text-[11px] tracking-[0.2em] uppercase text-cream/35">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h3 className="font-display text-xl sm:text-[1.35rem] text-cream leading-snug mb-3 pr-2">
          {item.title}
        </h3>

        <div className="mt-auto">
          <motion.div
            initial={false}
            animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <p className="font-body text-base sm:text-[1.05rem] text-cream/78 leading-relaxed pt-1 pb-1">
              {item.text}
            </p>
          </motion.div>

          {!open && (
            <p className="font-body text-sm text-gold/60 tracking-wide mt-2 flex items-center gap-2">
              <span className="inline-block w-4 h-px bg-gold/40" />
              Toca para leer
            </p>
          )}
        </div>
      </div>
    </motion.button>
  )
}

export default function Reasons() {
  return (
    <section className="relative py-20 sm:py-24 px-6 overflow-hidden" id="razones">
      <div className="absolute inset-0 bg-[#110D14]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(84,28,50,0.35)_0%,transparent_35%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_75%,rgba(221,187,119,0.08)_0%,transparent_30%)]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="De mi para ti"
          title={loveContent.reasons.title}
          subtitle={loveContent.reasons.subtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {loveContent.reasons.items.map((item, index) => (
            <ReasonCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
