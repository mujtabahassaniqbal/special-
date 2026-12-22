import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useMusic } from '../../context/MusicContext.jsx'

const clock = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00')

function Controls() {
  const { title, playing, muted, time, duration, toggle, toggleMute, seek } = useMusic()
  return (
    <>
      <div className="flex items-center gap-3">
        <button onClick={toggle} aria-label={playing ? 'Pause music' : 'Play music'} className="flex size-12 shrink-0 items-center justify-center rounded-full bg-burgundy text-cream transition active:scale-90">
          {playing ? <Pause size={18} fill="currentColor" strokeWidth={0} /> : <Play size={18} fill="currentColor" strokeWidth={0} className="ml-0.5" />}
        </button>
        <p className="min-w-0 flex-1">
          <span className="block type-label text-[#8a4560]">{playing ? 'Now playing' : 'Paused'}</span>
          <span className="block truncate font-display text-lg leading-snug font-semibold">{title}</span>
        </p>
        <button onClick={toggleMute} aria-label={muted ? 'Unmute music' : 'Mute music'} aria-pressed={muted} className="flex size-11 shrink-0 items-center justify-center rounded-full">
          {muted ? <VolumeX size={19} strokeWidth={1.6} /> : <Volume2 size={19} strokeWidth={1.6} />}
        </button>
      </div>
      <div className="mt-3 flex items-center gap-3 text-[0.8125rem] font-medium tabular-nums">
        <span>{clock(time)}</span>
        <input
          type="range"
          className="scrubber"
          aria-label="Track position"
          aria-valuetext={`${clock(time)} of ${clock(duration)}`}
          min={0}
          max={duration || 1}
          step={0.1}
          value={Math.min(time, duration || 1)}
          onChange={(e) => seek(Number(e.target.value))}
          style={{ '--fill': `${duration ? (time / duration) * 100 : 0}%` }}
        />
        <span>{clock(duration)}</span>
      </div>
    </>
  )
}

/** A round button that opens a small player. The bars move while the song is playing. */
export default function MusicPlayer({ panelClass = '' }) {
  const { title, playing } = useMusic()
  const [open, setOpen] = useState(false)
  const root = useRef(null)

  useEffect(() => {
    if (!open) return
    const outside = (e) => !root.current.contains(e.target) && setOpen(false)
    const escape = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  if (!title) return null

  return (
    <div ref={root} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Music player" className="flex size-12 items-center justify-center rounded-full transition active:scale-90">
        {playing ? (
          <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
            {[0, 0.25, 0.5].map((d) => (
              <span key={d} className="anim-bar h-full w-[3px] rounded-full bg-burgundy" style={{ animationDelay: `-${d}s` }} />
            ))}
          </span>
        ) : (
          <Music size={19} strokeWidth={1.6} />
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className={`paper absolute bottom-full mb-4 w-[min(20rem,calc(100vw-2rem))] rounded-3xl p-5 ${panelClass}`}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.35 }}
          >
            <Controls />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
