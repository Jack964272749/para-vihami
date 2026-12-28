import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Compass, X } from 'lucide-react'

const links = [
  { id: 'contador', label: 'Nuestro tiempo' },
  { id: 'razones', label: 'Razones' },
  { id: 'recuerdos', label: 'Recuerdos' },
  { id: 'videos', label: 'Videos' },
  { id: 'musica', label: 'Música' },
  { id: 'deseo', label: 'Deseo 11:11' },
  { id: 'carta', label: 'Carta' },
  { id: 'jardin', label: 'Jardín' },
  { id: 'mensajitos', label: 'Mensajitos' },
  { id: 'cupones', label: 'Cupones' },
]

export default function QuickNav() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onClickOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [open])

  const jumpTo = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div
      ref={rootRef}
      className="fixed left-4 bottom-4 z-40 safe-bottom"
      style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
    >
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            aria-label="Navegación rápida"
            className="mb-3 w-52 max-w-[calc(100vw-2rem)] rounded-2xl border border-gold/25 bg-night/90 p-2 backdrop-blur-md shadow-glow"
          >
            <p className="px-3 pt-1.5 pb-1 font-body text-[11px] uppercase tracking-[0.22em] text-gold/75">
              Ir a
            </p>
            <ul className="max-h-[55vh] overflow-y-auto no-scrollbar">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => jumpTo(link.id)}
                    className="flex min-h-[44px] w-full items-center rounded-xl px-3 font-body text-base text-cream/85 transition-colors hover:bg-wine/45 hover:text-gold text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2.5 rounded-full border border-gold/25 bg-night/70 px-3 py-2 backdrop-blur-md shadow-glow transition-colors hover:border-gold/50"
        whileTap={{ scale: 0.97 }}
        aria-expanded={open}
        aria-label={open ? 'Cerrar menú de secciones' : 'Abrir menú de secciones'}
        title="Secciones"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 bg-wine/70 text-gold">
          {open ? <X size={18} /> : <Compass size={18} />}
        </span>
        <span className="hidden sm:block pr-2 font-body text-sm text-cream/85">
          Secciones
        </span>
      </motion.button>
    </div>
  )
}
