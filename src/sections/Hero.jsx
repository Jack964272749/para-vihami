import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Music2, Pause, Play, Volume2 } from 'lucide-react'
import StarField from '../components/StarField'
import SunflowerSVG from '../components/SunflowerSVG'
import { loveContent } from '../data/loveContent'

export default function Hero({ music }) {
  const [secret, setSecret] = useState(false)
  const tapsRef = useRef([])
  const timerRef = useRef(null)

  const handleSunflowerTap = () => {
    const now = Date.now()
    tapsRef.current = [...tapsRef.current.filter((t) => now - t < 900), now]
    if (tapsRef.current.length >= 3) {
      tapsRef.current = []
      setSecret(true)
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setSecret(false), 2600)
    }
  }

  const scrollToNext = () => {
    const el = document.getElementById('contador')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="relative min-h-[100svh] flex items-end sm:items-center overflow-hidden grain vignette">
      {/* Background layers */}
      <div className="absolute inset-0 bg-[#0B0910]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(84,28,50,0.75)_0%,rgba(34,14,24,0.5)_35%,rgba(11,9,16,0.95)_75%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_70%,rgba(221,187,119,0.10)_0%,transparent_28%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(244,184,197,0.08)_0%,transparent_25%)]" />
      <StarField count={100} />

      {/* Soft hanging lights */}
      <div className="absolute top-0 left-0 right-0 h-28 pointer-events-none" aria-hidden="true">
        <div className="absolute left-[8%] top-[12%] w-1.5 h-1.5 rounded-full bg-gold/80 shadow-[0_0_18px_rgba(221,187,119,0.9)]" />
        <div className="absolute left-[28%] top-[7%] w-1 h-1 rounded-full bg-gold/70 shadow-[0_0_14px_rgba(221,187,119,0.8)]" />
        <div className="absolute left-[55%] top-[10%] w-1.5 h-1.5 rounded-full bg-gold/70 shadow-[0_0_16px_rgba(221,187,119,0.8)]" />
        <div className="absolute left-[78%] top-[6%] w-1 h-1 rounded-full bg-gold/60 shadow-[0_0_14px_rgba(221,187,119,0.7)]" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-24 pb-20 sm:py-24 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
        <div className="max-w-xl">
          <motion.p
            className="font-body text-gold/85 tracking-[0.32em] uppercase text-[11px] sm:text-xs mb-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            De Jack, con cariño
          </motion.p>

          <motion.h1
            className="font-display text-[2.6rem] leading-[0.95] sm:text-6xl md:text-7xl text-cream mb-6 text-balance"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35 }}
          >
            <span className="block">Para ti,</span>
            <span className="block text-blush italic mt-1">Vihami.</span>
          </motion.h1>

          <motion.p
            className="font-body text-xl sm:text-2xl md:text-[1.7rem] text-cream/90 leading-relaxed max-w-lg text-pretty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            {loveContent.hero.subtitle}
          </motion.p>

          <motion.p
            className="mt-6 font-body text-base sm:text-lg text-cream/68 leading-relaxed max-w-md text-pretty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.85 }}
          >
            {loveContent.hero.secondary}
          </motion.p>

          <motion.div
            className="mt-9 flex items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <button
              type="button"
              onClick={music.togglePlay}
              className="inline-flex items-center gap-2.5 rounded-full border border-gold/25 bg-white/[0.03] px-4 py-2.5 text-sm font-body text-cream/85 hover:bg-white/[0.07] hover:border-gold/45 transition-all"
              aria-label={music.isPlaying ? 'Pausar música' : 'Reproducir música'}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-wine/60 text-gold border border-gold/20">
                {music.isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
              </span>
              <span className="tracking-wide">{music.isPlaying ? 'Pausar música' : 'Poner musiquita'}</span>
            </button>
            <span className="hidden sm:inline font-body text-sm text-cream/40">
              {music.activeTrack?.title}
            </span>
          </motion.div>
        </div>

        {/* Sunflower composition */}
        <motion.div
          className="relative flex justify-center lg:justify-end items-end min-h-[260px] sm:min-h-[340px]"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 lg:left-auto lg:right-16 lg:translate-x-0 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(221,187,119,0.22)_0%,rgba(221,187,119,0.06)_35%,transparent_70%)] blur-2xl" />
          
          <div className="relative">
            {/* Stem hint */}
            <div className="absolute left-1/2 -translate-x-1/2 top-[68%] w-3 h-48 sm:h-64 bg-gradient-to-b from-[#6E8B3D] to-[#3F5A28] rounded-full opacity-80" />
            <div className="absolute left-[46%] top-[82%] w-16 h-8 bg-gradient-to-br from-[#7FA04A] to-[#4F6A2E] rounded-[100%_0_100%_0] rotate-[-25deg] opacity-80" />
            <div className="absolute right-[46%] top-[95%] w-14 h-7 bg-gradient-to-br from-[#7FA04A] to-[#4F6A2E] rounded-[0_100%_0_100%] rotate-[25deg] opacity-75" />

            <motion.button
              type="button"
              onClick={handleSunflowerTap}
              className="relative block cursor-pointer rounded-full"
              aria-label="Girasol"
              style={{ WebkitTapHighlightColor: 'transparent' }}
              animate={{ rotate: [0, 1.2, 0, -1.2, 0], y: [0, -4, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              whileTap={{ scale: 0.98 }}
            >
              <SunflowerSVG size={280} className="drop-shadow-[0_20px_45px_rgba(0,0,0,0.35)] sm:w-[340px] sm:h-[340px]" />
            </motion.button>

            {/* Small secondary sunflower */}
            <motion.div
              className="absolute -right-4 sm:-right-10 bottom-8 opacity-85"
              animate={{ rotate: [0, -2, 0, 2, 0], y: [0, -3, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            >
              <SunflowerSVG size={120} className="sm:w-[150px] sm:h-[150px]" />
            </motion.div>

            {/* Secret message */}
            <AnimatePresence>
              {secret && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  className="absolute left-1/2 -translate-x-1/2 -top-2 sm:top-0 w-max max-w-[260px] px-5 py-3 rounded-2xl bg-[#1A1218]/90 border border-gold/30 backdrop-blur-md shadow-glow"
                >
                  <p className="font-script text-2xl text-gold text-center" style={{ fontFamily: '"Great Vibes", cursive' }}>
                    {loveContent.easterEggs.sunflowerTripleTap}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        type="button"
        onClick={scrollToNext}
        className="absolute left-1/2 -translate-x-1/2 bottom-5 sm:bottom-8 z-10 flex flex-col items-center gap-2 text-cream/55 hover:text-gold/90 transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        aria-label="Bajar a la siguiente sección"
      >
        <span className="font-body text-[11px] tracking-[0.28em] uppercase">{loveContent.hero.scrollHint}</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.span>
      </motion.button>

      {/* Bottom blend */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#100C12] to-transparent pointer-events-none" />
    </section>
  )
}
