import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { loveContent } from '../data/loveContent'
import { asset } from '../utils/asset'

const rotations = [-2.2, 1.4, -1.1, 2.1, -1.6, 0.9]

export default function Memories() {
  const items = loveContent.memories.items
  const [active, setActive] = useState(null)

  const close = () => setActive(null)
  const prev = (e) => { e?.stopPropagation(); setActive((i) => (i - 1 + items.length) % items.length) }
  const next = (e) => { e?.stopPropagation(); setActive((i) => (i + 1) % items.length) }

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') setActive((i) => (i - 1 + items.length) % items.length)
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, items.length])

  return (
    <section className="relative py-20 sm:py-24 px-6 overflow-hidden" id="recuerdos">
      <div className="absolute inset-0 bg-gradient-to-b from-[#110D14] via-[#171118] to-[#100D13]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(221,187,119,0.07)_0%,transparent_30%)]" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#F4B8C5 0.7px, transparent 0.7px)', backgroundSize: '24px 24px' }} />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Lo que vamos guardando"
          title={loveContent.memories.title}
          subtitle={loveContent.memories.subtitle}
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto">
          {items.map((item, index) => (
            <motion.button
              key={item.caption + index}
              type="button"
              onClick={() => setActive(index)}
              className="group text-left"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              whileHover={{ y: -6, rotate: 0, scale: 1.01 }}
              style={{ rotate: `${rotations[index % rotations.length]}deg` }}
              aria-label={`Abrir recuerdo: ${item.caption}`}
            >
              <div className="bg-[#FBF6F1] p-2.5 sm:p-3 pb-3 sm:pb-4 rounded-[4px] shadow-[0_10px_30px_rgba(0,0,0,0.32)] transition-shadow duration-300 group-hover:shadow-[0_18px_40px_rgba(0,0,0,0.4)]">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E8DDD2]">
                  <img
                    src={asset(item.src)}
                    alt={item.alt || item.caption}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sepia-[0.12] saturate-[0.88] contrast-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10 pointer-events-none" />
                </div>
                <p className="mt-3 sm:mt-4 font-script text-[1.35rem] sm:text-[1.7rem] leading-none text-[#5A3A42] text-center px-1" style={{ fontFamily: '"Great Vibes", cursive' }}>
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        <p className="mt-10 text-center font-body text-sm text-cream/45 tracking-wide">
          {loveContent.memories.note}
        </p>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Recuerdo ampliado"
          >
            <motion.div
              className="relative w-full max-w-md sm:max-w-lg"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#FBF6F1] p-3 sm:p-4 pb-4 sm:pb-5 rounded-[4px] shadow-[0_20px_70px_rgba(0,0,0,0.5)]">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E8DDD2]">
                  <img
                    src={asset(items[active].src)}
                    alt={items[active].alt || items[active].caption}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <p className="mt-4 font-script text-3xl sm:text-4xl text-[#5A3A42] text-center" style={{ fontFamily: '"Great Vibes", cursive' }}>
                  {items[active].caption}
                </p>
              </div>

              <button
                type="button"
                onClick={close}
                className="absolute -top-12 right-0 sm:top-0 sm:-right-14 h-10 w-10 rounded-full bg-white/10 border border-white/15 text-cream flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Cerrar"
              >
                <X size={20} />
              </button>
              <button
                type="button"
                onClick={prev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-14 h-10 w-10 rounded-full bg-white/10 border border-white/15 text-cream flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Anterior"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={next}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-14 h-10 w-10 rounded-full bg-white/10 border border-white/15 text-cream flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Siguiente"
              >
                <ChevronRight size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
