import { motion } from 'framer-motion'
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, ExternalLink, Music4 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { loveContent } from '../data/loveContent'

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

function Vinyl({ spinning, coverLabel }) {
  return (
    <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 mx-auto">
      {/* Turntable base */}
      <div className="absolute inset-[-10px] sm:inset-[-14px] rounded-[28px] bg-gradient-to-br from-[#6A4A35] to-[#3A251A] shadow-[0_20px_50px_rgba(0,0,0,0.45)] border border-[#8B654A]/30" />
      <div className="absolute inset-[-2px] rounded-full bg-[#1a1a1a] shadow-inner" />
      {/* Disc */}
      <div
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,#2a2a2a_0%,#111_18%,#1c1c1c_19%,#111_20%,#1a1a1a_30%,#0f0f0f_31%,#171717_42%,#101010_43%,#151515_55%,#0f0f0f_56%,#141414_70%,#0c0c0c_100%)] shadow-[0_8px_25px_rgba(0,0,0,0.5)]"
        style={{
          animation: spinning ? 'spinSlow 4.5s linear infinite' : 'none',
        }}
      >
        {/* Grooves */}
        <div className="absolute inset-[8%] rounded-full border border-white/5" />
        <div className="absolute inset-[16%] rounded-full border border-white/5" />
        <div className="absolute inset-[24%] rounded-full border border-white/5" />
        <div className="absolute inset-[32%] rounded-full border border-white/5" />
        {/* Shine */}
        <div className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,rgba(255,255,255,0.08)_0%,transparent_35%,transparent_65%,rgba(255,255,255,0.05)_100%)]" />
        {/* Label */}
        <div className="absolute inset-[33%] rounded-full bg-gradient-to-br from-[#7A3048] via-[#5A2038] to-[#3E1828] border border-gold/30 flex items-center justify-center text-center px-4">
          <div>
            <div className="font-script text-gold text-xl sm:text-2xl leading-none" style={{ fontFamily: '"Great Vibes", cursive' }}>Para ti</div>
            <div className="font-body text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-cream/65 mt-1 line-clamp-2">{coverLabel}</div>
          </div>
        </div>
        {/* Center hole */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#D7C9B8] shadow-inner" />
      </div>

      {/* Tonearm */}
      <div className="absolute -right-2 sm:right-0 -top-2 sm:top-0 w-24 sm:w-28 h-48 pointer-events-none" aria-hidden="true">
        <div className="absolute right-6 top-2 w-10 h-10 rounded-full bg-gradient-to-br from-[#CFC2B0] to-[#8A7D6D] border border-[#D8CCBC] shadow-md" />
        <div className="absolute right-[2.1rem] top-10 w-[6px] h-28 bg-gradient-to-b from-[#D8CCBC] to-[#9A8E7F] rounded-full origin-top"
          style={{ transform: spinning ? 'rotate(22deg)' : 'rotate(8deg)', transition: 'transform 0.8s ease' }} />
        <div className="absolute right-[1.55rem] top-[8.5rem] w-4 h-7 rounded-sm bg-[#B8AA98]"
          style={{ transform: spinning ? 'rotate(22deg) translateX(8px)' : 'rotate(8deg)', transition: 'transform 0.8s ease' }} />
      </div>
    </div>
  )
}

function hasPlayableSrc(track) {
  return Boolean(track && typeof track.src === 'string' && track.src.trim())
}

function isExternalHttpUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim())
}

export default function MusicSection({ music }) {
  const {
    tracks, currentTrack, activeTrack, isPlaying, currentTime, duration,
    volume, audioError, togglePlay, nextTrack, prevTrack, seek, selectTrack, setVolume,
  } = music

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0
  const activeHasAudio = hasPlayableSrc(activeTrack)
  const activeExternalUrl = isExternalHttpUrl(activeTrack?.externalUrl) ? activeTrack.externalUrl.trim() : ''
  const hasAnyPlayable = tracks.some(hasPlayableSrc)

  return (
    <section className="relative py-20 sm:py-24 px-5 sm:px-6 overflow-hidden" id="musica">
      <div className="absolute inset-0 bg-[#100C12]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_30%,rgba(84,28,50,0.35)_0%,transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_70%,rgba(221,187,119,0.07)_0%,transparent_30%)]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Canciones que nos saben a algo"
          title={loveContent.music.title}
          subtitle={loveContent.music.subtitle}
        />

        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-12 items-center">
          <div className="relative">
            <Vinyl spinning={isPlaying} coverLabel={activeTrack?.title || 'Nuestra música'} />
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-5 sm:p-7 backdrop-blur-sm shadow-soft">
            <div className="mb-5">
              <p className="font-body text-[11px] tracking-[0.25em] uppercase text-gold/75 mb-2">Sonando ahora</p>
              <h3 className="font-display text-2xl sm:text-3xl text-cream leading-tight">{activeTrack?.title}</h3>
              <p className="font-body text-lg text-cream/65 mt-1">{activeTrack?.artist}</p>
            </div>

            {/* Progress */}
            <div className="mb-5">
              <div className="relative h-7 flex items-center">
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={Math.min(currentTime, duration || 0)}
                  onChange={(e) => seek(Number(e.target.value))}
                  disabled={!activeHasAudio}
                  className="range-gold w-full cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Progreso de la canción"
                  style={{
                    background: `linear-gradient(90deg, #DDBB77 ${progress}%, rgba(255,245,239,0.18) ${progress}%)`,
                  }}
                />
              </div>
              <div className="flex justify-between font-body text-xs text-cream/45 mt-1 tabular-nums">
                <span>{formatTime(currentTime)}</span>
                <span>{duration > 0 ? formatTime(duration) : '--:--'}</span>
              </div>
              {(!activeHasAudio || audioError) && (
                <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-3">
                  <p className="font-body text-sm text-blush/85 leading-relaxed flex-1">
                    {!activeHasAudio
                      ? `Esta canción no tiene archivo local todavía. Puedes escucharla en ${activeTrack?.platform || 'YouTube'} o pasar a la siguiente.`
                      : `No encontré el archivo de audio en public/music/. Puedes abrirla en ${activeTrack?.platform || 'YouTube'}.`}
                  </p>
                  {activeExternalUrl && (
                    <a
                      href={activeExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-gold/35 bg-wine/50 px-4 py-2 font-body text-sm text-cream hover:bg-wine transition-colors shrink-0"
                    >
                      <ExternalLink size={15} className="text-gold" />
                      Abrir en {activeTrack?.platform || 'YouTube'}
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center justify-between gap-y-4 gap-x-3 mb-6">
              <div className="flex items-center gap-3 sm:gap-4 mx-auto sm:mx-0">
                <button
                  type="button"
                  onClick={prevTrack}
                  disabled={!hasAnyPlayable}
                  className="h-11 w-11 rounded-full border border-white/10 bg-white/[0.03] text-cream/85 flex items-center justify-center hover:bg-white/[0.08] hover:border-gold/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Canción anterior"
                >
                  <SkipBack size={18} />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  className="h-14 w-14 rounded-full bg-wine border border-gold/35 text-gold flex items-center justify-center hover:bg-[#6A2440] transition-colors shadow-glow"
                  aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
                >
                  {isPlaying ? <Pause size={22} /> : <Play size={22} className="ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={nextTrack}
                  disabled={!hasAnyPlayable}
                  className="h-11 w-11 rounded-full border border-white/10 bg-white/[0.03] text-cream/85 flex items-center justify-center hover:bg-white/[0.08] hover:border-gold/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Siguiente canción"
                >
                  <SkipForward size={18} />
                </button>
              </div>

              <div className="flex items-center justify-center sm:justify-end gap-2 w-full sm:w-auto sm:ml-auto min-w-0">
                <button
                  type="button"
                  onClick={() => setVolume(volume > 0 ? 0 : 0.7)}
                  className="flex h-11 w-11 items-center justify-center text-cream/60 hover:text-gold transition-colors shrink-0"
                  aria-label={volume > 0 ? 'Silenciar' : 'Activar sonido'}
                >
                  {volume > 0 ? <Volume2 size={18} /> : <VolumeX size={18} />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="range-gold w-28 sm:w-24"
                  aria-label="Volumen"
                  style={{
                    background: `linear-gradient(90deg, #DDBB77 ${volume * 100}%, rgba(255,245,239,0.18) ${volume * 100}%)`,
                  }}
                />
              </div>
            </div>

            {/* Track list */}
            <div className="space-y-2">
              {tracks.map((track, index) => {
                const active = index === currentTrack
                const playable = hasPlayableSrc(track)
                const externalUrl = isExternalHttpUrl(track.externalUrl) ? track.externalUrl.trim() : ''
                return (
                  <div
                    key={`${track.artist}-${track.title}`}
                    className={`flex items-center gap-2 rounded-xl px-2.5 sm:px-3 py-1.5 transition-colors ${active ? 'bg-wine/30 border border-gold/20' : 'hover:bg-white/[0.03] border border-transparent'}`}
                  >
                    <button
                      type="button"
                      onClick={() => selectTrack(index)}
                      className="flex items-center gap-3 flex-1 min-w-0 min-h-[44px] py-1 text-left"
                      aria-label={
                        playable
                          ? `Reproducir ${track.title}`
                          : externalUrl
                            ? `Abrir ${track.title} en ${track.platform || 'YouTube'}`
                            : track.title
                      }
                    >
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs shrink-0 ${active ? 'bg-gold/15 text-gold' : 'bg-white/[0.04] text-cream/45'}`}>
                        {active && isPlaying ? <Music4 size={14} /> : index + 1}
                      </span>
                      <span className="min-w-0">
                        <span className={`block font-body text-base truncate ${active ? 'text-cream' : 'text-cream/85'}`}>{track.title}</span>
                        <span className="block font-body text-sm text-cream/55 truncate">
                          {track.artist}
                          {!playable && externalUrl ? ` · ${track.platform || 'YouTube'}` : ''}
                        </span>
                      </span>
                    </button>
                    {externalUrl && (
                      <a
                        href={externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-11 w-11 items-center justify-center text-cream/45 hover:text-gold transition-colors shrink-0 rounded-full"
                        aria-label={`Abrir ${track.title} en ${track.platform || 'plataforma'}`}
                        title={`Abrir en ${track.platform || 'plataforma'}`}
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                )
              })}
            </div>

            <p className="mt-5 font-body text-xs text-cream/35 leading-relaxed">
              {loveContent.music.hint} Si agregas archivos MP3 en <span className="text-cream/55">public/music/</span>, sonarán aquí mismo.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
