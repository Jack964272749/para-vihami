import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import StarField from '../components/StarField'
import { loveContent } from '../data/loveContent'

export default function WishSection() {
  const [revealed, setRevealed] = useState(false)
  const [shooting, setShooting] = useState(false)

  const handleReveal = () => {
    if (revealed) return
    setShooting(true)
    setTimeout(() => {
      setRevealed(true)
    }, 700)
    setTimeout(() => setShooting(false), 1800)
  }

  return (
    <section className="relative py-24 sm:py-28 px-6 overflow-hidden min-h-[90svh] flex items-center" id="deseo">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,#2A1E45_0%,#151225_35%,#0B0912_75%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(221,187,119,0.10)_0%,transparent_25%)]" />
      <StarField count={120} className="opacity-90" />
      <StarField count={25} tint="gold" className="opacity-60" />

      {/* Nebula / glow */}
      <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(244,184,197,0.10)_0%,rgba(120,80,160,0.10)_30%,transparent_68%)] blur-2xl pointer-events-none" />

      {/* Shooting star */}
      <AnimatePresence>
        {shooting && (
          <motion.div
            className="absolute z-20 pointer-events-none"
            initial={{ left: '10%', top: '18%', opacity: 0 }}
            animate={{ left: '72%', top: '42%', opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            <div className="relative">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FFF6D6] shadow-[0_0_18px_8px_rgba(255,246,214,0.9)]" />
              <div className="absolute top-1/2 right-2 -translate-y-1/2 h-[2px] w-28 sm:w-40 bg-gradient-to-l from-[#FFF6D6] to-transparent rounded-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-3xl mx-auto w-full text-center">
        <motion.p
          className="font-body text-gold/80 tracking-[0.35em] uppercase text-[11px] sm:text-xs mb-6"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Un momento especial
        </motion.p>

        {/* Clock */}
        <motion.div
          className="relative inline-block mb-8"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <div className="absolute -inset-8 rounded-full bg-gold/10 blur-3xl" />
          <div className="relative font-display text-7xl sm:text-8xl md:text-9xl tracking-[0.08em] text-cream drop-shadow-[0_0_30px_rgba(221,187,119,0.15)]">
            <span className="bg-gradient-to-b from-[#FFF5DC] via-[#F2DCA8] to-[#DDBB77] bg-clip-text text-transparent">
              {loveContent.wish.time}
            </span>
          </div>
          <div className="absolute -top-2 -right-4 sm:-right-8 text-gold/80" aria-hidden="true">
            <Sparkles size={28} />
          </div>
          <div className="absolute bottom-1 -left-3 sm:-left-6 text-blush/60" aria-hidden="true">
            <Sparkles size={18} />
          </div>
        </motion.div>

        <motion.h2
          className="font-display text-3xl sm:text-4xl md:text-5xl text-cream mb-5 text-balance"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {loveContent.wish.title}
        </motion.h2>

        <motion.p
          className="font-body text-lg sm:text-xl text-cream/65 mb-10 max-w-xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Cierra los ojitos un segundo... y cuando estés lista, toca aquí.
        </motion.p>

        {!revealed && (
          <motion.button
            type="button"
            onClick={handleReveal}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-gold/35 bg-white/[0.04] hover:bg-wine/35 text-cream font-body text-lg tracking-wide transition-all shadow-glow"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold">✦</span>
            {loveContent.wish.button}
          </motion.button>
        )}

        <AnimatePresence>
          {revealed && (
            <motion.div
              className="mt-6 mx-auto max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              <div className="relative rounded-3xl border border-gold/20 bg-white/[0.04] backdrop-blur-sm px-6 py-8 sm:px-10 sm:py-10 shadow-glow">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#1A1525] border border-gold/20 rounded-full">
                  <span className="font-body text-[11px] tracking-[0.25em] uppercase text-gold/80">Mi deseo</span>
                </div>
                <p className="font-display text-xl sm:text-2xl md:text-[1.7rem] text-cream leading-relaxed text-pretty">
                  “{loveContent.wish.reveal}”
                </p>
                <div className="my-6 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
                <p className="font-body text-lg sm:text-xl text-blush/85 leading-relaxed text-pretty">
                  {loveContent.wish.sub}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0E0B12] to-transparent pointer-events-none" />
    </section>
  )
}
