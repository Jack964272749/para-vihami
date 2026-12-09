import { motion, AnimatePresence } from 'framer-motion'
import { Music2, Pause, Play } from 'lucide-react'

export default function FloatingMusicButton({ music }) {
  const { isPlaying, togglePlay, activeTrack, audioError } = music
  return (
    <div className="fixed right-4 bottom-4 z-40 safe-bottom" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
      <motion.button
        type="button"
        onClick={togglePlay}
        className="group flex items-center gap-3 rounded-full border border-gold/25 bg-night/70 backdrop-blur-md px-3 py-2 shadow-glow hover:border-gold/50 transition-colors"
        whileTap={{ scale: 0.97 }}
        aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
        title={isPlaying ? 'Pausar música' : 'Reproducir música'}
      >
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-wine/70 border border-gold/20 text-gold">
          {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
          {isPlaying && (
            <span className="absolute -right-0.5 -top-0.5 flex gap-[2px]">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-[2px] rounded-full bg-gold/90"
                  style={{
                    height: 8,
                    animation: `twinkle ${0.7 + i * 0.15}s ease-in-out ${i * 0.1}s infinite`,
                  }}
                />
              ))}
            </span>
          )}
        </span>
        <span className="hidden sm:block pr-2 text-left">
          <span className="block font-body text-[11px] uppercase tracking-[0.2em] text-gold/80">Nuestra canción</span>
          <span className="block font-body text-sm text-cream/85 max-w-[150px] truncate">
            {audioError && !isPlaying ? 'Toca para intentar' : activeTrack?.title}
          </span>
        </span>
      </motion.button>
    </div>
  )
}
