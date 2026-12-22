import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { music } from '../data/content.js'

const MusicContext = createContext(null)
export const useMusic = () => useContext(MusicContext)

// The song in src/assets/music is found when the site is built.
const [src] = Object.values(
  import.meta.glob('../assets/music/*.{mp3,m4a,ogg,wav}', { eager: true, query: '?url', import: 'default' }),
)

export function MusicProvider({ children }) {
  const audio = useRef(null)
  const started = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const play = useCallback(() => {
    // If the browser refuses, the player simply stays paused and can be pressed again.
    audio.current?.play().catch(() => setPlaying(false))
  }, [])

  const toggle = useCallback(() => {
    if (audio.current?.paused) play()
    else audio.current?.pause()
  }, [play])

  // Starts the song the first time only, so a choice to pause it is respected afterwards.
  // Must be called from a tap: browsers block sound otherwise.
  const begin = useCallback(() => {
    if (!started.current) play()
  }, [play])

  const seek = useCallback((seconds) => {
    if (audio.current) audio.current.currentTime = seconds
    setTime(seconds)
  }, [])

  const value = useMemo(
    () => ({
      title: src ? music.title : null,
      playing,
      muted,
      time,
      duration,
      begin,
      toggle,
      seek,
      toggleMute: () => setMuted((m) => !m),
    }),
    [playing, muted, time, duration, begin, toggle, seek],
  )

  return (
    <MusicContext.Provider value={value}>
      {children}
      {src && (
        <audio
          ref={audio}
          src={src}
          muted={muted}
          loop
          preload="auto"
          onPlay={() => {
            started.current = true
            setPlaying(true)
          }}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        />
      )}
    </MusicContext.Provider>
  )
}
