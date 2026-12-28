import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Share2, Check, Ticket, HeartHandshake, RotateCcw } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { loveContent } from '../data/loveContent'

const STORAGE_KEY = 'vihami-redeemed-coupons'

function loadRedeemed() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveRedeemed(list) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {
    // Ignore storage errors (private mode / quota).
  }
}

function CouponCard({ coupon, index, redeemed, onToggleRedeem }) {
  const [flipped, setFlipped] = useState(false)
  const [copied, setCopied] = useState(false)

  const shareText = `Cupón de amor de Jack para Vihami: ${coupon.text} 💛`

  const handleToggleFlip = () => {
    setFlipped((v) => !v)
  }

  const handleCardKeyDown = (e) => {
    if (e.target !== e.currentTarget) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleToggleFlip()
    }
  }

  const handleRedeem = (e) => {
    e.stopPropagation()
    onToggleRedeem(coupon.title)
  }

  const handleShare = async (e) => {
    e.stopPropagation()
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Cupón de amor', text: shareText })
        return
      } catch {
        // User cancelled or share failed; fall through to WhatsApp/copy.
      }
    }
    const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleCopy = async (e) => {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(shareText)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = shareText
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    }
  }

  return (
    <motion.div
      role="button"
      tabIndex={0}
      onClick={handleToggleFlip}
      onKeyDown={handleCardKeyDown}
      className="relative w-full min-h-[285px] sm:min-h-[270px] text-left [perspective:1000px] cursor-pointer rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      aria-label={`Cupón: ${coupon.title}${redeemed ? ' (canjeado)' : ''}. ${flipped ? 'Mostrar frente' : 'Voltear para ver'}`}
    >
      <motion.div
        className="relative w-full h-full min-h-[285px] sm:min-h-[270px]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front */}
        <div
          className={`absolute inset-0 rounded-2xl border p-5 flex flex-col overflow-hidden transition-colors ${
            redeemed
              ? 'border-gold/45 bg-gradient-to-br from-[#23151D] to-[#130E12]'
              : 'border-gold/25 bg-gradient-to-br from-[#2A1822] to-[#171115]'
          }`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
          <div className="absolute -right-5 -bottom-5 text-gold/[0.07] pointer-events-none">
            <Ticket size={120} />
          </div>
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="font-body text-[10px] tracking-[0.25em] uppercase text-gold/70">Cupón de amor</span>
            {redeemed ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-gold/15 px-2.5 py-0.5 font-body text-[11px] uppercase tracking-[0.14em] text-gold">
                <Check size={11} />
                Canjeado
              </span>
            ) : (
              <span className="font-body text-xs text-cream/35">#{String(index + 1).padStart(2, '0')}</span>
            )}
          </div>
          <h3 className={`font-display text-2xl leading-snug mb-3 pr-4 ${redeemed ? 'text-cream/75' : 'text-cream'}`}>
            {coupon.title}
          </h3>
          {redeemed && (
            <p className="font-body text-sm text-gold/75">
              Ya lo disfrutamos (o está en camino) ♡
            </p>
          )}
          <div className="mt-auto flex items-center gap-2 text-cream/45">
            <span className="h-px flex-1 bg-white/10" />
            <span className="font-body text-xs tracking-[0.18em] uppercase">Toca para abrir</span>
            <span className="h-px flex-1 bg-white/10" />
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-2xl border border-gold/30 bg-gradient-to-br from-[#3A1C2A] to-[#1E141A] p-5 flex flex-col"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blush/60 to-transparent" />
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <p className="font-body text-[10px] tracking-[0.25em] uppercase text-blush/75">Vale por</p>
            {redeemed && (
              <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-gold/15 px-2.5 py-0.5 font-body text-[11px] uppercase tracking-[0.14em] text-gold">
                <Check size={11} />
                Canjeado
              </span>
            )}
          </div>
          <p className="font-display text-xl sm:text-[1.3rem] text-cream leading-snug mb-2">
            {coupon.text}
          </p>
          <p className="font-script text-2xl text-gold/80 mb-3" style={{ fontFamily: '"Great Vibes", cursive' }}>
            Con amor, Jack
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRedeem}
              className={`inline-flex min-h-[44px] items-center gap-1.5 px-3.5 py-2 rounded-full border text-sm font-body transition-colors ${
                redeemed
                  ? 'bg-gold/15 border-gold/45 text-gold hover:bg-gold/25'
                  : 'bg-wine/80 border-gold/35 text-cream hover:bg-wine'
              }`}
              aria-label={redeemed ? `Deshacer canje de ${coupon.title}` : `Marcar como canjeado ${coupon.title}`}
            >
              {redeemed ? <RotateCcw size={14} /> : <HeartHandshake size={14} className="text-gold" />}
              {redeemed ? 'Deshacer' : 'Canjear'}
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex min-h-[44px] items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/10 text-cream/85 text-sm font-body hover:bg-white/[0.1] transition-colors"
              aria-label={`Compartir cupón ${coupon.title}`}
            >
              <Share2 size={14} />
              Compartir
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/10 text-cream/85 text-sm font-body hover:bg-white/[0.1] transition-colors"
              aria-label={`Copiar cupón ${coupon.title}`}
            >
              {copied ? <Check size={14} className="text-gold" /> : <Copy size={14} />}
              {copied ? 'Copiado' : 'Copiar'}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function LoveCoupons() {
  const [redeemedTitles, setRedeemedTitles] = useState(loadRedeemed)
  const items = loveContent.coupons.items

  useEffect(() => {
    saveRedeemed(redeemedTitles)
  }, [redeemedTitles])

  const toggleRedeem = (title) => {
    setRedeemedTitles((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    )
  }

  const redeemedCount = items.filter((coupon) => redeemedTitles.includes(coupon.title)).length

  return (
    <section className="relative py-20 sm:py-24 px-5 sm:px-6 overflow-hidden" id="cupones">
      <div className="absolute inset-0 bg-gradient-to-b from-[#100D13] via-[#140F16] to-[#100D13]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_70%,rgba(221,187,119,0.06)_0%,transparent_30%)]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Para canjear cuando quieras"
          title={loveContent.coupons.title}
          subtitle={loveContent.coupons.subtitle}
        />

        {redeemedCount > 0 && (
          <div className="mb-8 flex justify-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-white/[0.03] px-4 py-1.5 font-body text-sm text-gold/90">
              <Check size={14} />
              <span>
                {redeemedCount} de {items.length} {redeemedCount === 1 ? 'cupón canjeado' : 'cupones canjeados'}
              </span>
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {items.map((coupon, index) => (
            <CouponCard
              key={coupon.title}
              coupon={coupon}
              index={index}
              redeemed={redeemedTitles.includes(coupon.title)}
              onToggleRedeem={toggleRedeem}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
