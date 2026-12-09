import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import WelcomeScreen from './sections/WelcomeScreen'
import Hero from './sections/Hero'
import LoveCounter from './sections/LoveCounter'
import Reasons from './sections/Reasons'
import Memories from './sections/Memories'
import MusicSection from './sections/MusicSection'
import WishSection from './sections/WishSection'
import LetterSection from './sections/LetterSection'
import SunflowerGarden from './sections/SunflowerGarden'
import SurpriseMessages from './sections/SurpriseMessages'
import LoveCoupons from './sections/LoveCoupons'
import FinalSurprise from './sections/FinalSurprise'
import FloatingMusicButton from './components/FloatingMusicButton'
import { loveContent } from './data/loveContent'
import { asset } from './utils/asset'

export default function App() {
  const tracks = loveContent.music.tracks
  const [entered, setEntered] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [audioReady, setAudioReady] = useState(false)
  const [audioError, setAudioError] = useState(false)
  const audioRef = useRef(null)

  const activeTrack = tracks[currentTrack]

  // Create audio element once
  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'metadata'
    audio.volume = 0.7
    audioRef.current = audio

    const onTime = () => setCurrentTime(audio.currentTime || 0)
    const onMeta = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
      setAudioReady(true)
      setAudioError(false)
    }
    const onEnd = () => {
      setCurrentTrack((i) => (i + 1) % tracks.length)
      // keep playing the next track
      setTimeout(() => {
        const a = audioRef.current
        if (!a) return
        const p = a.play()
        if (p && typeof p.catch === 'function') p.catch(() => setIsPlaying(false))
      }, 80)
    }
    const onError = () => {
      // File may not exist yet; keep UI functional.
      setAudioReady(false)
      setAudioError(true)
      setIsPlaying(false)
    }
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)

    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onMeta)
    audio.addEventListener('durationchange', onMeta)
    audio.addEventListener('ended', onEnd)
    audio.addEventListener('error', onError)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)

    return () => {
      audio.pause()
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onMeta)
      audio.removeEventListener('durationchange', onMeta)
      audio.removeEventListener('ended', onEnd)
      audio.removeEventListener('error', onError)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
    }
  }, [tracks.length])

  const syncAudioSource = useCallback((track) => {
    const audio = audioRef.current
    if (!audio || !track) return
    const nextSrc = asset(track.src)
    const absoluteNext = new URL(nextSrc, window.location.href).href
    if (audio.src !== absoluteNext) {
      audio.src = nextSrc
      audio.load()
      setCurrentTime(0)
      setDuration(0)
      setAudioError(false)
    }
  }, [])

  // Sync source when track changes
  useEffect(() => {
    syncAudioSource(activeTrack)
  }, [activeTrack, syncAudioSource])

  // Keep volume in sync
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  // When track changes while playing, auto-play new track
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      const p = audio.play()
      if (p && typeof p.catch === 'function') p.catch(() => setIsPlaying(false))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrack])

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      await audio.play()
      setIsPlaying(true)
      setAudioError(false)
    } catch {
      // Autoplay restrictions or missing file
      setIsPlaying(false)
      setAudioError(Boolean(audio.error))
    }
  }, [])

  const pause = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  const togglePlay = useCallback(() => {
    if (isPlaying) pause()
    else play()
  }, [isPlaying, pause, play])

  const nextTrack = useCallback(() => {
    const nextIndex = (currentTrack + 1) % tracks.length
    setCurrentTrack(nextIndex)
    if (isPlaying && audioRef.current) {
      syncAudioSource(tracks[nextIndex])
      const p = audioRef.current.play()
      if (p && typeof p.catch === 'function') p.catch(() => setIsPlaying(false))
    }
  }, [currentTrack, isPlaying, syncAudioSource, tracks])

  const prevTrack = useCallback(() => {
    const audio = audioRef.current
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0
      return
    }
    const prevIndex = (currentTrack - 1 + tracks.length) % tracks.length
    setCurrentTrack(prevIndex)
    if (isPlaying && audio) {
      syncAudioSource(tracks[prevIndex])
      const p = audio.play()
      if (p && typeof p.catch === 'function') p.catch(() => setIsPlaying(false))
    }
  }, [currentTrack, isPlaying, syncAudioSource, tracks])

  const seek = useCallback((time) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = time
    setCurrentTime(time)
  }, [])

  const selectTrack = useCallback((index) => {
    setCurrentTrack(index)
    setIsPlaying(true)
    const audio = audioRef.current
    if (audio && tracks[index]) {
      syncAudioSource(tracks[index])
      const p = audio.play()
      if (p && typeof p.catch === 'function') p.catch(() => setIsPlaying(false))
    }
  }, [syncAudioSource, tracks])

  const handleEnter = useCallback(async () => {
    setEntered(true)
    // User gesture: try to start music softly.
    const audio = audioRef.current
    if (audio) {
      audio.volume = volume
      try {
        await audio.play()
        setIsPlaying(true)
      } catch {
        // No local file yet or blocked; that's ok.
        setIsPlaying(false)
      }
    }
  }, [volume])

  const music = useMemo(() => ({
    tracks,
    currentTrack,
    activeTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    audioReady,
    audioError,
    play,
    pause,
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    selectTrack,
    setVolume,
  }), [tracks, currentTrack, activeTrack, isPlaying, currentTime, duration, volume, audioReady, audioError, play, pause, togglePlay, nextTrack, prevTrack, seek, selectTrack])

  return (
    <div className="min-h-screen bg-night text-cream overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!entered && (
          <WelcomeScreen key="welcome" onEnter={handleEnter} />
        )}
      </AnimatePresence>

      {entered && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="relative"
        >
          <motion.div
            className="pointer-events-none fixed inset-0 z-[60]"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(221,187,119,0.28)_0%,rgba(244,184,197,0.10)_25%,transparent_65%)]" />
          </motion.div>
          <Hero music={music} />
          <LoveCounter />
          <Reasons />
          <Memories />
          <MusicSection music={music} />
          <WishSection />
          <LetterSection />
          <SunflowerGarden />
          <SurpriseMessages />
          <LoveCoupons />
          <FinalSurprise />
          <footer className="relative px-6 py-10 text-center text-sm text-cream/55 safe-bottom">
            <p className="font-body tracking-wide">
              Hecho con mucho cariño por {loveContent.couple.from} para {loveContent.couple.to}.
            </p>
          </footer>
          <FloatingMusicButton music={music} />
        </motion.main>
      )}
    </div>
  )
}
