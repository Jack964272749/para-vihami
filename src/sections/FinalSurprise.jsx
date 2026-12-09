import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import StarField from '../components/StarField'
import SunflowerSVG from '../components/SunflowerSVG'
import { loveContent } from '../data/loveContent'

const burstPieces = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2
  const distance = 50 + Math.random() * 80
  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    size: 3 + Math.random() * 5,
    delay: Math.random() * 0.15,
    gold: i % 3 !== 0,
  }
})

export default function FinalSurprise() {
  const [open, setOpen] = useState(false)

  return (
    <section className="relative py-24 sm:py-32 px-6 overflow-hidden min-h-[85svh] flex items-center" id="final">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(84,28,50,0.55)_0%,rgba(20,12,18,0.9)_45%,#0B0910_80%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(221,187,119,0.10)_0%,transparent_35%)]" />
      <StarField count={90} />

      {/* Floating golden particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-gold/50"
            style={{
              left: `${8 + (i * 7) % 84}%`,
              top: `${10 + (i * 13) % 75}%`,
              width: 2 + (i % 3),
              height: 2 + (i % 3),
              boxShadow: '0 0 10px rgba(221,187,119,0.7)',
              animation: `floatSoft ${5 + (i % 4)}s ease-in-out ${i * 0.3}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Sunflowers at bottom sides */}
      <div className="absolute bottom-[-10px] left-[-10px] sm:left-[4%] opacity-70 pointer-events-none" aria-hidden="true">
        <motion.div animate={{ rotate: [-2, 2, -2] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
          <SunflowerSVG size={160} className="sm:w-[210px] sm:h-[210px]" />
        </motion.div>
      </div>
      <div className="absolute bottom-[-5px] right-[-10px] sm:right-[4%] opacity-60 pointer-events-none" aria-hidden="true">
        <motion.div animate={{ rotate: [2, -2, 2] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}>
          <SunflowerSVG size={130} className="sm:w-[180px] sm:h-[180px]" />
        </motion.div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.p
          className="font-body text-gold/80 tracking-[0.32em] uppercase text-[11px] sm:text-xs mb-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Y una última cosa...
        </motion.p>

        <motion.h2
          className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight text-cream mb-10 text-balance"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          “{loveContent.final.line1}”
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mb-10"
        >
          <p className="font-script text-5xl sm:text-6xl md:text-7xl text-blush mb-4" style={{ fontFamily: '"Great Vibes", cursive' }}>
            {loveContent.final.line2}
          </p>
          <p className="font-body text-xl sm:text-2xl text-gold/85">
            {loveContent.final.line3}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="relative inline-block"
        >
          {!open ? (
            <motion.button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-gold/35 bg-white/[0.04] hover:bg-wine/40 text-cream font-body text-lg tracking-wide transition-all shadow-glow"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Sparkles size={18} className="text-gold" />
              {loveContent.final.button}
            </motion.button>
          ) : (
            <div className="relative">
              {/* Burst */}
              <div className="absolute left-1/2 top-1/2 pointer-events-none" aria-hidden="true">
                {burstPieces.map((p) => (
                  <motion.span
                    key={p.id}
                    className="absolute rounded-full"
                    style={{
                      width: p.size,
                      height: p.size,
                      backgroundColor: p.gold ? '#DDBB77' : '#F4B8C5',
                      boxShadow: `0 0 10px ${p.gold ? 'rgba(221,187,119,0.9)' : 'rgba(244,184,197,0.8)'}`,
                    }}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                    animate={{ x: p.x, y: p.y, opacity: 0, scale: 1 }}
                    transition={{ duration: 1.2, delay: p.delay, ease: 'easeOut' }}
                  />
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="relative rounded-3xl border border-gold/25 bg-white/[0.05] backdrop-blur-sm px-6 py-8 sm:px-10 sm:py-9 shadow-glow max-w-xl mx-auto"
              >
                <div className="flex justify-center mb-4 text-gold">
                  <Heart className="fill-gold/30" />
                </div>
                <p className="font-display text-xl sm:text-2xl md:text-[1.7rem] text-cream leading-relaxed text-pretty">
                  {loveContent.final.secret}
                </p>
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
