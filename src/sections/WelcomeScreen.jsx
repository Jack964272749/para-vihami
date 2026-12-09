import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import StarField from '../components/StarField'
import { loveContent } from '../data/loveContent'

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: 10 + Math.random() * 80,
  top: 15 + Math.random() * 70,
  size: 2 + Math.random() * 4,
  delay: Math.random() * 4,
  duration: 5 + Math.random() * 4,
}))

function Envelope() {
  return (
    <div className="relative mx-auto w-40 h-28 sm:w-48 sm:h-32">
      <div className="absolute inset-0 rounded-md bg-[#F6EEE6] shadow-[0_12px_40px_rgba(0,0,0,0.35)] border border-[#E8D8C9]" />
      {/* bottom fold */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 192 128" preserveAspectRatio="none" aria-hidden="true">
        <polygon points="0,128 96,58 192,128" fill="#EFE3D6" />
        <polygon points="0,0 0,128 96,58" fill="#F4EAE0" />
        <polygon points="192,0 192,128 96,58" fill="#F4EAE0" />
        <line x1="0" y1="128" x2="96" y2="58" stroke="#D8C7B5" strokeWidth="1" />
        <line x1="192" y1="128" x2="96" y2="58" stroke="#D8C7B5" strokeWidth="1" />
      </svg>
      {/* top flap */}
      <svg className="absolute left-0 top-0 w-full h-[62%]" viewBox="0 0 192 80" preserveAspectRatio="none" aria-hidden="true">
        <polygon points="0,0 192,0 96,78" fill="#F7F0E8" stroke="#DCCDBC" strokeWidth="1" />
      </svg>
      {/* seal */}
      <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="flex items-center justify-center w-11 h-11 rounded-full bg-wine border border-gold/50 shadow-[0_4px_14px_rgba(84,28,50,0.5)]">
          <Heart size={18} className="text-blush fill-blush/70" />
        </div>
      </div>
      {/* glow */}
      <div className="absolute -inset-6 -z-10 rounded-full bg-gold/10 blur-2xl" />
    </div>
  )
}

export default function WelcomeScreen({ onEnter }) {
  return (
    <motion.section
      className="relative min-h-screen flex items-center justify-center px-6 py-16 overflow-hidden bg-night"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02, filter: 'blur(6px)' }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(84,28,50,0.55)_0%,rgba(22,12,20,0.9)_40%,#0B0910_75%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(221,187,119,0.10)_0%,transparent_30%)]" />
      <StarField count={90} />

      {/* Golden floating particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full bg-gold/60"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              boxShadow: '0 0 12px rgba(221,187,119,0.7)',
              animation: `floatSoft ${p.duration}s ease-in-out ${p.delay}s infinite`,
              opacity: 0.55,
            }}
          />
        ))}
      </div>

      {/* Moon-ish glow */}
      <div className="absolute top-[12%] right-[12%] w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[radial-gradient(circle_at_35%_35%,#FFF8E8_0%,#F2DCA8_25%,rgba(221,187,119,0.15)_55%,transparent_70%)] opacity-70 blur-[1px]" />

      <div className="relative z-10 w-full max-w-md mx-auto text-center">
        <motion.p
          className="font-body text-gold/80 tracking-[0.35em] uppercase text-[11px] sm:text-xs mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Un detalle para ti
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Envelope />
          </motion.div>
        </motion.div>

        <motion.h1
          className="font-display text-[2rem] leading-tight sm:text-4xl md:text-5xl text-cream text-balance mb-10"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <span className="block text-gold/90 font-script text-[2.4rem] sm:text-5xl mb-3" style={{ fontFamily: '"Great Vibes", cursive' }}>
            Vihami,
          </span>
          {loveContent.welcome.line}
        </motion.h1>

        <motion.button
          type="button"
          onClick={onEnter}
          className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full border border-gold/40 bg-wine/35 backdrop-blur-sm text-cream font-body text-lg tracking-wide shadow-glow hover:bg-wine/55 hover:border-gold/70 transition-all duration-300"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_0%,rgba(221,187,119,0.28),transparent_60%)] opacity-70" />
          <span className="relative">{loveContent.welcome.button}</span>
        </motion.button>

        <motion.p
          className="mt-8 font-body text-sm text-cream/45 tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
        >
          (Pon el volumen suavecito)
        </motion.p>
      </div>

      {/* bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-night to-transparent" />
    </motion.section>
  )
}
