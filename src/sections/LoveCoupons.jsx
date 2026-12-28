import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Share2, Check, Ticket } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { loveContent } from '../data/loveContent'

function CouponCard({ coupon, index }) {
  const [flipped, setFlipped] = useState(false)
  const [copied, setCopied] = useState(false)

  const shareText = `Cupón de amor de Jack para Vihami: ${coupon.text} 💛`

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
    // Fallback: open WhatsApp share without phone number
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
      // Fallback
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
    <motion.button
      type="button"
      onClick={() => setFlipped((v) => !v)}
      className="relative w-full min-h-[210px] sm:min-h-[230px] text-left [perspective:1000px]"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      aria-label={`Cupón: ${coupon.title}. ${flipped ? 'Mostrar frente' : 'Voltear para ver'}`}
    >
      <motion.div
        className="relative w-full h-full min-h-[210px] sm:min-h-[230px]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-2xl border border-gold/25 bg-gradient-to-br from-[#2A1822] to-[#171115] p-5 flex flex-col overflow-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
          <div className="absolute -right-5 -bottom-5 text-gold/[0.07]">
            <Ticket size={120} />
          </div>
          <div className="flex items-center justify-between mb-4">
            <span className="font-body text-[10px] tracking-[0.25em] uppercase text-gold/70">Cupón de amor</span>
            <span className="font-body text-xs text-cream/30">#{String(index + 1).padStart(2, '0')}</span>
          </div>
          <h3 className="font-display text-2xl text-cream leading-snug mb-3 pr-6">{coupon.title}</h3>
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
          <p className="font-body text-[10px] tracking-[0.25em] uppercase text-blush/75 mb-3">Vale por</p>
          <p className="font-display text-xl sm:text-[1.35rem] text-cream leading-snug mb-5">
            {coupon.text}
          </p>
          <p className="font-script text-2xl text-gold/80 mb-5" style={{ fontFamily: '"Great Vibes", cursive' }}>
            Con amor, Jack
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex min-h-[44px] items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/10 text-cream/85 text-sm font-body hover:bg-white/[0.1] transition-colors"
              aria-label={`Compartir cupón ${coupon.title}`}
            >
              <Share2 size={14} />
              Compartir
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/10 text-cream/85 text-sm font-body hover:bg-white/[0.1] transition-colors"
              aria-label={`Copiar cupón ${coupon.title}`}
            >
              {copied ? <Check size={14} className="text-gold" /> : <Copy size={14} />}
              {copied ? 'Copiado' : 'Copiar'}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.button>
  )
}

export default function LoveCoupons() {
  return (
    <section className="relative py-20 sm:py-24 px-6 overflow-hidden" id="cupones">
      <div className="absolute inset-0 bg-gradient-to-b from-[#100D13] via-[#140F16] to-[#100D13]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_70%,rgba(221,187,119,0.06)_0%,transparent_30%)]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Para canjear cuando quieras"
          title={loveContent.coupons.title}
          subtitle={loveContent.coupons.subtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {loveContent.coupons.items.map((coupon, index) => (
            <CouponCard key={coupon.title} coupon={coupon} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
