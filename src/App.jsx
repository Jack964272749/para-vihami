import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import WelcomeScreen from './sections/WelcomeScreen'
import Hero from './sections/Hero'
import LoveCounter from './sections/LoveCounter'
import Reasons from './sections/Reasons'
import Memories from './sections/Memories'
import VideosSection from './sections/VideosSection'
import MusicSection from './sections/MusicSection'
import WishSection from './sections/WishSection'
import LetterSection from './sections/LetterSection'
import SunflowerGarden from './sections/SunflowerGarden'
import SurpriseMessages from './sections/SurpriseMessages'
import LoveCoupons from './sections/LoveCoupons'
import FinalSurprise from './sections/FinalSurprise'
import FloatingMusicButton from './components/FloatingMusicButton'
import QuickNav from './components/QuickNav'
import { loveContent } from './data/loveContent'
import { asset } from './utils/asset'

function hasPlayableSrc(track) {
  return Boolean(track && typeof track.src === 'string' && track.src.trim())
}

function isExternalHttpUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim())
}

function findPlayableIndex(tracks, startIndex, direction = 1) {
  if (!tracks.length) return -1
  for (let offset = 0; offset < tracks.length; offset++) {
    const idx = (startIndex + offset * direction + tracks.length * 2) % tracks.length
    if (hasPlayableSrc(tracks[idx])) return idx
  }
  return -1
}

export default function App() {
  const tracks = loveContent.music.tracks
  const [entered, setEntered] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(() => {
    const firstPlayable = findPlayableIndex(tracks, 0, 1)
    return firstPlayable >= 0 ? firstPlayable : 0
  })
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [audioReady, setAudioReady] = useState(false)
  const [audioError, setAudioError] = useState(false)
  const audioRef = useRef(null)
  const currentTrackRef = useRef(currentTrack)

  const activeTrack = tracks[currentTrack]

  useEffect(() => {
    currentTrackRef.current = currentTrack
  }, [currentTrack])

  const syncAudioSource = useCallback((track) => {
    const audio = audioRef.current
    if (!audio) return false

    if (!hasPlayableSrc(track)) {
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
      setCurrentTime(0)
      setDuration(0)
      setAudioReady(false)
      setAudioError(false)
      return false
    }

    const nextSrc = asset(track.src.trim())
    const absoluteNext = new URL(nextSrc, window.location.href).href
    if (audio.src !== absoluteNext) {
      audio.src = nextSrc
      audio.load()
      setCurrentTime(0)
      setDuration(0)
      setAudioReady(false)
      setAudioError(false)
    }
    return true
  }, [])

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
      const nextIndex = findPlayableIndex(
        tracks,
        (currentTrackRef.current + 1) % tracks.length,
        1
      )
      if (nextIndex === -1) {
        setIsPlaying(false)
        return
      }
      currentTrackRef.current = nextIndex
      setCurrentTrack(nextIndex)
      if (syncAudioSource(tracks[nextIndex])) {
        const p = audio.play()
        if (p && typeof p.catch === 'function') p.catch(() => setIsPlaying(false))
      }
    }
    const onError = () => {
      if (!audio.getAttribute('src')) {
        setAudioReady(false)
        setAudioError(false)
        setIsPlaying(false)
        return
      }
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
  }, [syncAudioSource, tracks])

  // Sync source when track changes
  useEffect(() => {
    syncAudioSource(activeTrack)
  }, [activeTrack, syncAudioSource])

  // Keep volume in sync
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return

    let targetIndex = currentTrackRef.current
    if (!hasPlayableSrc(tracks[targetIndex])) {
      targetIndex = findPlayableIndex(tracks, (targetIndex + 1) % tracks.length, 1)
      if (targetIndex === -1) {
        if (isExternalHttpUrl(activeTrack?.externalUrl)) {
          window.open(activeTrack.externalUrl.trim(), '_blank', 'noopener,noreferrer')
        }
        setIsPlaying(false)
        return
      }
      currentTrackRef.current = targetIndex
      setCurrentTrack(targetIndex)
    }

    if (!syncAudioSource(tracks[targetIndex])) {
      setIsPlaying(false)
      return
    }

    try {
      await audio.play()
      setIsPlaying(true)
      setAudioError(false)
    } catch {
      setIsPlaying(false)
      setAudioError(Boolean(audio.error))
    }
  }, [activeTrack, syncAudioSource, tracks])

  const pause = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  const togglePlay = useCallback(() => {
    if (isPlaying) pause()
    else play()
  }, [isPlaying, pause, play])

  const nextTrack = useCallback(() => {
    const nextIndex = findPlayableIndex(tracks, (currentTrackRef.current + 1) % tracks.length, 1)
    if (nextIndex === -1) {
      pause()
      return
    }
    const shouldPlay = isPlaying
    currentTrackRef.current = nextIndex
    setCurrentTrack(nextIndex)
    if (syncAudioSource(tracks[nextIndex]) && shouldPlay && audioRef.current) {
      const p = audioRef.current.play()
      if (p && typeof p.catch === 'function') p.catch(() => setIsPlaying(false))
    }
  }, [isPlaying, pause, syncAudioSource, tracks])

  const prevTrack = useCallback(() => {
    const audio = audioRef.current
    if (audio && hasPlayableSrc(activeTrack) && audio.currentTime > 3) {
      audio.currentTime = 0
      return
    }
    const prevIndex = findPlayableIndex(
      tracks,
      (currentTrackRef.current - 1 + tracks.length) % tracks.length,
      -1
    )
    if (prevIndex === -1) {
      pause()
      return
    }
    const shouldPlay = isPlaying
    currentTrackRef.current = prevIndex
    setCurrentTrack(prevIndex)
    if (syncAudioSource(tracks[prevIndex]) && shouldPlay && audio) {
      const p = audio.play()
      if (p && typeof p.catch === 'function') p.catch(() => setIsPlaying(false))
    }
  }, [activeTrack, isPlaying, pause, syncAudioSource, tracks])

  const seek = useCallback((time) => {
    const audio = audioRef.current
    if (!audio || !hasPlayableSrc(activeTrack)) return
    audio.currentTime = time
    setCurrentTime(time)
  }, [activeTrack])

  const selectTrack = useCallback((index) => {
    const track = tracks[index]
    if (!track) return

    currentTrackRef.current = index
    setCurrentTrack(index)

    if (!hasPlayableSrc(track)) {
      syncAudioSource(track)
      setIsPlaying(false)
      if (isExternalHttpUrl(track.externalUrl)) {
        window.open(track.externalUrl.trim(), '_blank', 'noopener,noreferrer')
      }
      return
    }

    const audio = audioRef.current
    if (audio && syncAudioSource(track)) {
      const p = audio.play()
      if (p && typeof p.catch === 'function') p.catch(() => setIsPlaying(false))
    }
  }, [syncAudioSource, tracks])

  const handleEnter = useCallback(async () => {
    setEntered(true)
    const audio = audioRef.current
    if (!audio) return

    const targetIndex = findPlayableIndex(tracks, 0, 1)
    if (targetIndex === -1) {
      setIsPlaying(false)
      return
    }

    currentTrackRef.current = targetIndex
    setCurrentTrack(targetIndex)
    audio.volume = volume
    syncAudioSource(tracks[targetIndex])

    try {
      await audio.play()
      setIsPlaying(true)
      setAudioError(false)
    } catch {
      setIsPlaying(false)
    }
  }, [syncAudioSource, tracks, volume])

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
          className="relative overflow-x-hidden"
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
          <VideosSection onVideoPlay={pause} />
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
          <QuickNav />
          <FloatingMusicButton music={music} />
        </motion.main>
      )}
    </div>
  )
}
