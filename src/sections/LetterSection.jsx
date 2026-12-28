import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { loveContent } from '../data/loveContent'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [])
  return reduced
}

export default function LetterSection() {
  const [open, setOpen] = useState(false)
  const [revealedCount, setRevealedCount] = useState(0)
  const [done, setDone] = useState(false)
  const [hiddenNote, setHiddenNote] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const timerRef = useRef(null)

  const fullText = useMemo(() => loveContent.letter.paragraphs.join('\n\n'), [])
  const visibleText = done || reducedMotion ? fullText : fullText.slice(0, revealedCount)

  useEffect(() => {
    if (!open || done || reducedMotion) return
    if (revealedCount >= fullText.length) {
      setDone(true)
      return
    }
    timerRef.current = setTimeout(() => {
      // Reveal a few chars at a time for natural speed
      const step = fullText[revealedCount] === '\n' ? 2 : 2
      setRevealedCount((c) => Math.min(fullText.length, c + step))
    }, 28)
    return () => clearTimeout(timerRef.current)
  }, [open, revealedCount, done, fullText, reducedMotion])

  const handleOpen = () => {
    setOpen(true)
    if (reducedMotion) {
      setDone(true)
      setRevealedCount(fullText.length)
    }
  }

  const skip = () => {
    setDone(true)
    setRevealedCount(fullText.length)
    clearTimeout(timerRef.current)
  }

  const paragraphs = visibleText.split('\n\n')

  return (
    <section className="relative py-20 sm:py-24 px-6 overflow-hidden" id="carta">
      <div className="absolute inset-0 bg-gradient-to-b from-[#100D13] via-[#161018] to-[#100D13]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(221,187,119,0.07)_0%,transparent_35%)]" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <SectionHeading
          eyebrow="Con todo mi cariño"
          title={loveContent.letter.title}
          subtitle={loveContent.letter.subtitle}
        />

        <div className="relative max-w-3xl mx-auto">
          {/* Hidden note easter egg */}
          <button
            type="button"
            onClick={() => setHiddenNote((v) => !v)}
            className="absolute -top-2 right-2 sm:right-8 z-20 min-w-[68px] min-h-[44px] px-2 rotate-6 bg-[#F3E8D8] rounded-sm shadow-md border border-[#E2D2BE] flex items-center justify-center hover:rotate-2 transition-transform"
            aria-label="Una notita escondida"
            title="Una notita"
          >
            <span className="font-script text-[#8A5A68] text-lg" style={{ fontFamily: '"Great Vibes", cursive' }}>para ti</span>
          </button>
          <AnimatePresence>
            {hiddenNote && (
              <motion.div
                initial={{ opacity: 0, y: -8, rotate: 6 }}
                animate={{ opacity: 1, y: 0, rotate: 2 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute -top-16 right-0 sm:right-4 z-30 bg-[#FBF4EA] text-[#5A3A42] px-4 py-3 rounded-md shadow-lg border border-[#E6D8C8] max-w-[240px]"
              >
                <p className="font-script text-2xl leading-snug" style={{ fontFamily: '"Great Vibes", cursive' }}>
                  {loveContent.easterEggs.hiddenNote}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {!open ? (
            <motion.button
              type="button"
              onClick={handleOpen}
              className="group relative w-full text-left mx-auto block"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              aria-label="Abrir la carta"
            >
              <div className="relative mx-auto max-w-xl aspect-[4/2.7] sm:aspect-[4/2.5]">
                <div className="absolute inset-0 rounded-lg bg-[#F4EBE1] shadow-[0_18px_60px_rgba(0,0,0,0.35)] border border-[#E5D6C5]" />
                {/* Inner border */}
                <div className="absolute inset-3 sm:inset-4 rounded-md border border-[#DCCAB5]/70" />
                {/* Bottom folds */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 520" preserveAspectRatio="none" aria-hidden="true">
                  <polygon points="0,520 400,260 800,520" fill="#EDE0D1" />
                  <polygon points="0,0 0,520 400,260" fill="#F2E7D9" opacity="0.95" />
                  <polygon points="800,0 800,520 400,260" fill="#F2E7D9" opacity="0.95" />
                  <line x1="0" y1="520" x2="400" y2="260" stroke="#D6C3AE" strokeWidth="1.5" />
                  <line x1="800" y1="520" x2="400" y2="260" stroke="#D6C3AE" strokeWidth="1.5" />
                </svg>
                {/* Top flap */}
                <svg className="absolute left-0 top-0 w-full h-[58%]" viewBox="0 0 800 300" preserveAspectRatio="none" aria-hidden="true">
                  <polygon points="0,0 800,0 400,290" fill="#F7F0E7" stroke="#DCCDBC" strokeWidth="1.5" />
                </svg>

                {/* Seal */}
                <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#7A2E45] to-[#4E1A2D] border-2 border-gold/50 shadow-[0_8px_20px_rgba(84,28,50,0.5)] group-hover:scale-105 transition-transform duration-300">
                    <Heart size={28} className="text-blush fill-blush/60" />
                    <div className="absolute inset-1 rounded-full border border-gold/20" />
                  </div>
                </div>

                <div className="absolute bottom-6 sm:bottom-8 left-0 right-0 text-center z-10">
                  <p className="font-script text-2xl sm:text-3xl text-[#7A4A58]" style={{ fontFamily: '"Great Vibes", cursive' }}>
                    {loveContent.letter.seal}
                  </p>
                </div>
              </div>
              <p className="mt-6 text-center font-body text-cream/55 text-sm tracking-wide">
                Toca el sobre para abrirlo
              </p>
            </motion.button>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-2xl"
            >
              {/* Envelope flap opening hint */}
              <motion.div
                className="mx-auto max-w-xl mb-[-2px] relative h-16 sm:h-20"
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 0.6, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <svg className="w-full h-full" viewBox="0 0 800 120" preserveAspectRatio="none" aria-hidden="true">
                  <polygon points="120,120 400,10 680,120" fill="#EDE2D3" stroke="#D8C8B4" strokeWidth="1.5" />
                </svg>
              </motion.div>

              <motion.div
                className="paper-texture relative rounded-sm shadow-[0_18px_60px_rgba(0,0,0,0.35)] border border-[#E4D6C6] px-6 py-8 sm:px-10 sm:py-10 md:px-12 md:py-12"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* paper details */}
                <div className="absolute top-0 left-8 sm:left-12 bottom-0 w-px bg-[#E8CFCF]/50" />
                <div className="absolute top-6 right-6 text-gold/25" aria-hidden="true">
                  <Heart size={22} />
                </div>

                <div className="relative">
                  <div className="space-y-5 font-body text-[1.18rem] sm:text-[1.25rem] leading-[1.85] text-[#3F2F35]">
                    {paragraphs.map((p, i) => (
                      <p key={i} className={i === 0 ? 'font-script text-3xl sm:text-4xl text-[#6A3445] mb-2' : ''} style={i === 0 ? { fontFamily: '"Great Vibes", cursive' } : undefined}>
                        {p}
                        {(!done && !reducedMotion && i === paragraphs.length - 1) && (
                          <span className="writing-cursor" />
                        )}
                      </p>
                    ))}
                  </div>

                  {done && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3, duration: 0.8 }}
                      className="mt-8 pt-4"
                    >
                      <p className="font-script text-3xl sm:text-4xl text-[#6A3445]" style={{ fontFamily: '"Great Vibes", cursive' }}>
                        {loveContent.letter.signature}
                      </p>
                    </motion.div>
                  )}
                </div>
              </motion.div>

              {!done && !reducedMotion && (
                <div className="mt-5 text-center">
                  <button
                    type="button"
                    onClick={skip}
                    className="inline-flex min-h-[44px] items-center px-3 font-body text-sm text-cream/65 hover:text-gold transition-colors underline underline-offset-4 decoration-white/20"
                  >
                    Saltar animación y leer todo
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
