import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { loveContent } from '../data/loveContent'

export default function SurpriseMessages() {
  const messages = loveContent.surprises.messages
  const [current, setCurrent] = useState(null)
  const [key, setKey] = useState(0)
  const lastRef = useRef(-1)

  const pick = () => {
    if (messages.length === 0) return
    let next = Math.floor(Math.random() * messages.length)
    if (messages.length > 1) {
      let guard = 0
      while (next === lastRef.current && guard < 20) {
        next = Math.floor(Math.random() * messages.length)
        guard++
      }
    }
    lastRef.current = next
    setCurrent(messages[next])
    setKey((k) => k + 1)
  }

  return (
    <section className="relative py-20 sm:py-24 px-6 overflow-hidden" id="mensajitos">
      <div className="absolute inset-0 bg-[#120E15]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(84,28,50,0.35)_0%,transparent_45%)]" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <SectionHeading
          eyebrow="Para cuando me pienses"
          title={loveContent.surprises.title}
          subtitle="Un botoncito para esos momentos en los que quieras sentirme cerquita."
        />

        <div className="mx-auto max-w-xl">
          <div className="min-h-[150px] sm:min-h-[170px] flex items-center justify-center mb-8">
            <AnimatePresence mode="wait">
              {current ? (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="relative w-full rounded-3xl border border-gold/20 bg-white/[0.04] backdrop-blur-sm px-6 py-8 sm:px-8 shadow-glow"
                >
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-wine border border-gold/30 flex items-center justify-center text-blush">
                    <Heart size={16} className="fill-blush/70" />
                  </div>
                  <p className="font-display text-2xl sm:text-3xl text-cream leading-snug text-balance">
                    “{current}”
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="px-6 py-8"
                >
                  <p className="font-body text-lg text-cream/45 italic">
                    Tengo algo bonito que decirte...
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            type="button"
            onClick={pick}
            className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-wine/70 border border-gold/30 text-cream font-body text-lg hover:bg-wine transition-all shadow-glow"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <Heart size={18} className="text-blush fill-blush/40" />
            {loveContent.surprises.button}
          </motion.button>
        </div>
      </div>
    </section>
  )
}
