import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Film, Instagram, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { loveContent } from '../data/loveContent'
import { asset } from '../utils/asset'

const INITIAL_VISIBLE = 6

function resolveVideoSrc(item) {
  if (!item?.file) return ''
  const cleanFile = item.file.trim().replace(/^\/+/, '')
  const fileName = cleanFile.toLowerCase().endsWith('.mp4') ? cleanFile : `${cleanFile}.mp4`
  const baseUrl = asset(`/videos/${fileName}`)
  return item.poster ? baseUrl : `${baseUrl}#t=0.1`
}

function resolvePosterSrc(item) {
  if (!item?.poster) return undefined
  return asset(item.poster)
}

function VideoCard({ item, index, onVideoPlay }) {
  const containerRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '250px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const poster = resolvePosterSrc(item)

  return (
    <motion.article
      ref={containerRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.05 }}
      className="overflow-hidden rounded-2xl border border-gold/20 bg-white/[0.03] shadow-soft backdrop-blur-sm"
    >
      <div className="relative aspect-[9/16] bg-[#0B0910]">
        <video
          src={resolveVideoSrc(item)}
          poster={poster}
          preload={inView ? 'metadata' : 'none'}
          controls
          playsInline
          onPlay={() => onVideoPlay?.()}
          className="h-full w-full object-cover"
          aria-label={item.title}
        />
      </div>
      <div className="px-4 py-3.5 sm:px-5">
        <h3 className="font-display text-lg sm:text-xl text-cream leading-snug text-center">
          {item.title}
        </h3>
      </div>
    </motion.article>
  )
}

export default function VideosSection({ onVideoPlay }) {
  const { title, subtitle, emptyMessage, instagramUrl, instagramLabel, items = [] } = loveContent.videos
  const validItems = items.filter((item) => item && item.file && item.file.trim())
  const [showAll, setShowAll] = useState(false)

  const visibleItems = showAll ? validItems : validItems.slice(0, INITIAL_VISIBLE)
  const hiddenCount = Math.max(0, validItems.length - INITIAL_VISIBLE)

  return (
    <section className="relative py-20 sm:py-24 px-5 sm:px-6 overflow-hidden" id="videos">
      <div className="absolute inset-0 bg-gradient-to-b from-[#100D13] via-[#150E17] to-[#100C12]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_30%,rgba(84,28,50,0.28)_0%,transparent_48%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_75%,rgba(221,187,119,0.06)_0%,transparent_35%)]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Momentos en movimiento"
          title={title}
          subtitle={subtitle}
        />

        {validItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.65 }}
            className="mx-auto max-w-xl rounded-3xl border border-gold/20 bg-white/[0.03] px-6 py-10 sm:px-8 text-center backdrop-blur-sm shadow-soft"
          >
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-gold/25 bg-wine/40 text-gold">
              <Film size={24} />
            </div>
            <p className="font-body text-lg sm:text-xl text-cream/80 leading-relaxed text-pretty">
              {emptyMessage}
            </p>
          </motion.div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {visibleItems.map((item, index) => (
                <VideoCard
                  key={`${item.file}-${index}`}
                  item={item}
                  index={index}
                  onVideoPlay={onVideoPlay}
                />
              ))}
            </div>

            {hiddenCount > 0 && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-gold/30 bg-white/[0.04] px-6 py-2.5 font-body text-base text-cream/90 transition-all hover:bg-white/[0.08] hover:border-gold/55"
                >
                  {showAll ? (
                    <>
                      <ChevronUp size={18} className="text-gold shrink-0" />
                      <span>Mostrar menos videos</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown size={18} className="text-gold shrink-0" />
                      <span>Ver más videos ({hiddenCount} más)</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}

        <div className="mt-8 flex justify-center">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-gold/35 bg-wine/60 px-7 py-3 font-body text-base sm:text-lg tracking-wide text-cream shadow-glow transition-all hover:bg-wine hover:border-gold/60"
          >
            <Instagram size={18} className="text-gold shrink-0" />
            <span>{instagramLabel}</span>
            <ExternalLink size={15} className="text-cream/70 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  )
}
