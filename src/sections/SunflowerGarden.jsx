import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import SunflowerSVG from '../components/SunflowerSVG'
import { loveContent } from '../data/loveContent'

function MiniSparkle({ style }) {
  return <span className="absolute rounded-full bg-gold/80 pointer-events-none" style={style} />
}

export default function SunflowerGarden() {
  const [flowers, setFlowers] = useState(() => [
    { id: 1, x: 18, y: 62, scale: 0.9, rot: -6 },
    { id: 2, x: 72, y: 58, scale: 1, rot: 5 },
    { id: 3, x: 45, y: 68, scale: 0.75, rot: -2 },
  ])
  const [bursts, setBursts] = useState([])
  const idRef = useRef(10)
  const areaRef = useRef(null)

  const addFlower = (clientX, clientY) => {
    const el = areaRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * 100
    const y = ((clientY - rect.top) / rect.height) * 100
    // Keep within bounds
    const clampedX = Math.min(90, Math.max(10, x))
    const clampedY = Math.min(85, Math.max(20, y))
    const id = ++idRef.current
    const scale = 0.65 + Math.random() * 0.45
    const rot = -10 + Math.random() * 20
    setFlowers((prev) => {
      const next = [...prev, { id, x: clampedX, y: clampedY, scale, rot }]
      return next.length > 18 ? next.slice(next.length - 18) : next
    })

    // Sparkle burst
    const burstId = id
    const pieces = Array.from({ length: 8 }, (_, i) => ({
      id: `${burstId}-${i}`,
      dx: (Math.random() - 0.5) * 80,
      dy: (Math.random() - 0.8) * 80,
      size: 3 + Math.random() * 4,
    }))
    setBursts((b) => [...b, { id: burstId, x: clampedX, y: clampedY, pieces }])
    setTimeout(() => setBursts((b) => b.filter((p) => p.id !== burstId)), 900)
  }

  const handleClick = (e) => {
    addFlower(e.clientX, e.clientY)
  }

  const count = flowers.length
  const special = count >= 9

  return (
    <section className="relative py-20 sm:py-24 px-6 overflow-hidden" id="jardin">
      <div className="absolute inset-0 bg-gradient-to-b from-[#100D13] via-[#141018] to-[#0F0C12]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(221,187,119,0.10)_0%,transparent_35%)]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Un detallito floreciente"
          title={loveContent.garden.title}
          subtitle={loveContent.garden.message}
        />

        <div className="max-w-4xl mx-auto">
          <div
            ref={areaRef}
            onClick={handleClick}
            className="relative h-[380px] sm:h-[460px] rounded-[28px] border border-gold/15 bg-gradient-to-b from-[#1A1520] via-[#17131A] to-[#1A2016] overflow-hidden cursor-pointer shadow-soft select-none"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                const rect = areaRef.current?.getBoundingClientRect()
                if (rect) addFlower(rect.left + rect.width / 2, rect.top + rect.height / 2)
              }
            }}
            aria-label="Toca para plantar un girasol"
          >
            {/* Sky / stars inside garden */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(84,28,50,0.25)_0%,transparent_60%)]" />
            <div className="absolute top-4 left-6 w-1 h-1 bg-cream/70 rounded-full shadow-[0_0_8px_#fff]" />
            <div className="absolute top-10 right-16 w-1.5 h-1.5 bg-cream/60 rounded-full shadow-[0_0_10px_#fff]" />
            <div className="absolute top-16 left-1/3 w-1 h-1 bg-gold/70 rounded-full shadow-[0_0_8px_#DDBB77]" />
            <div className="absolute top-8 right-1/3 w-1 h-1 bg-cream/50 rounded-full" />

            {/* Ground */}
            <div className="absolute bottom-0 left-0 right-0 h-[38%] bg-gradient-to-t from-[#1E2A18] via-[#26331D] to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-[18%] bg-gradient-to-t from-[#172012] to-transparent" />

            {/* Hint */}
            <div className="absolute top-4 left-0 right-0 text-center pointer-events-none px-4">
              <p className="font-body text-sm sm:text-base text-cream/55 tracking-wide">
                {loveContent.garden.hint}
              </p>
            </div>

            {/* Flowers */}
            <AnimatePresence>
              {flowers.map((f) => (
                <motion.div
                  key={f.id}
                  className="absolute"
                  style={{ left: `${f.x}%`, top: `${f.y}%`, transform: 'translate(-50%, -50%)' }}
                  initial={{ opacity: 0, scale: 0, y: 20 }}
                  animate={{ opacity: 1, scale: f.scale, y: 0, rotate: f.rot }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                >
                  <SunflowerSVG size={110} className="drop-shadow-[0_8px_18px_rgba(0,0,0,0.35)]" />
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Bursts */}
            {bursts.map((b) => (
              <div key={b.id} className="absolute pointer-events-none" style={{ left: `${b.x}%`, top: `${b.y}%` }}>
                {b.pieces.map((p) => (
                  <motion.span
                    key={p.id}
                    className="absolute rounded-full bg-gold"
                    style={{ width: p.size, height: p.size, boxShadow: '0 0 8px rgba(221,187,119,0.9)' }}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{ x: p.dx, y: p.dy, opacity: 0, scale: 0.3 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                ))}
              </div>
            ))}

            {/* Counter badge */}
            <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-black/25 border border-white/10 backdrop-blur-sm">
              <p className="font-body text-xs text-cream/70">
                <span className="text-gold font-semibold">{count}</span> {count === 1 ? 'girasol' : 'girasoles'}
              </p>
            </div>

            {/* Special glow when many */}
            <AnimatePresence>
              {special && (
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(221,187,119,0.14)_0%,transparent_55%)]" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {special && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 text-center font-body text-lg text-gold/85"
              >
                {loveContent.garden.specialMessage}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
