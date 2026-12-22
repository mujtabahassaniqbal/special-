import { useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ChevronDown, ChevronUp, X } from 'lucide-react'
import { useJourney } from '../../context/JourneyContext.jsx'
import { chapters } from '../../data/chapters.js'
import Dialog from '../ui/Dialog.jsx'
import HeartShape from '../art/HeartShape.jsx'
import MusicPlayer from './MusicPlayer.jsx'

function ProgressLine() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-linear-to-r from-gold via-dusty to-rose-soft"
      style={{ scaleX }}
    />
  )
}

/** A slim index down the right-hand edge. On phones it sits inside the page margin. */
function Rail() {
  const { active, goTo } = useJourney()
  return (
    <nav aria-label="Chapters" className="glass fixed top-1/2 right-px z-50 -translate-y-1/2 rounded-full py-1.5 lg:right-5 lg:px-1.5 lg:py-3">
      <ol>
        {chapters.map((c, i) => (
          <li key={c.id}>
            <button
              onClick={() => goTo(i)}
              aria-current={i === active ? 'step' : undefined}
              aria-label={`Chapter ${i + 1}: ${c.title}`}
              className="group relative flex h-[min(2rem,6svh)] w-[18px] items-center lg:size-8 justify-center rounded-full"
            >
              {i === active ? (
                <motion.span layoutId="rail-heart" className="block w-3 text-burgundy lg:w-4">
                  <HeartShape className="w-full" />
                </motion.span>
              ) : (
                <span className={`size-1.5 rounded-full transition-transform duration-300 group-hover:scale-[2] ${i < active ? 'bg-burgundy' : 'bg-burgundy/40'}`} />
              )}
              <span className="glass pointer-events-none absolute right-full mr-4 hidden translate-x-2 lg:block rounded-full px-4 py-1.5 type-label whitespace-nowrap opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                {c.title}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}

function ChapterSheet({ onClose, onPick }) {
  const { active } = useJourney()
  return (
    <Dialog label="Chapters" onClose={onClose} className="items-end bg-wine/50 backdrop-blur-sm">
      <motion.div
        className="paper max-h-[88svh] w-full overflow-y-auto rounded-t-[2rem] px-6 pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center justify-between">
          <p className="type-heading">Our chapters</p>
          <button onClick={onClose} aria-label="Close chapters" className="-mr-2 flex size-12 items-center justify-center rounded-full">
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>
        <ol className="mt-2">
          {chapters.map((c, i) => (
            <li key={c.id} className="border-t border-gold/35 first:border-0">
              <button
                onClick={() => onPick(i)}
                aria-current={i === active ? 'step' : undefined}
                className="flex min-h-13 w-full items-center gap-4 text-left"
              >
                <span className="w-6 type-label tabular-nums">{i + 1}</span>
                <span className={`flex-1 font-display text-xl ${i === active ? 'font-semibold' : ''}`}>{c.title}</span>
                {i === active && <HeartShape className="w-4 text-dusty" />}
              </button>
            </li>
          ))}
        </ol>
      </motion.div>
    </Dialog>
  )
}

/** Phone: everything within reach of one thumb. */
function Dock() {
  const { active, goTo } = useJourney()
  const [open, setOpen] = useState(false)
  const step = 'flex size-12 shrink-0 items-center justify-center rounded-full transition active:scale-90 disabled:opacity-30'

  return (
    <>
      <nav
        aria-label="Chapters"
        className="glass fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-1/2 z-50 flex w-[min(23rem,calc(100%-1.5rem))] -translate-x-1/2 items-center rounded-full p-1 lg:hidden"
      >
        <button className={step} onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous chapter">
          <ChevronUp size={20} strokeWidth={1.6} />
        </button>
        <button onClick={() => setOpen(true)} className="min-w-0 flex-1 py-1" aria-label={`Chapter ${active + 1} of ${chapters.length}: ${chapters[active].title}. Show all chapters`}>
          <span className="block truncate type-label leading-tight">{chapters[active].title}</span>
          <span className="mx-auto mt-1.5 flex w-28 gap-[3px]" aria-hidden="true">
            {chapters.map((c, i) => (
              <span key={c.id} className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${i <= active ? 'bg-burgundy' : 'bg-burgundy/20'}`} />
            ))}
          </span>
        </button>
        <button className={step} onClick={() => goTo(active + 1)} disabled={active === chapters.length - 1} aria-label="Next chapter">
          <ChevronDown size={20} strokeWidth={1.6} />
        </button>
        <span className="h-6 w-px bg-burgundy/20" />
        <MusicPlayer panelClass="right-0" />
      </nav>
      <AnimatePresence>
        {open && (
          <ChapterSheet
            onClose={() => setOpen(false)}
            onPick={(i) => {
              setOpen(false)
              // Let the sheet release the page before moving it.
              setTimeout(() => goTo(i, { turnPage: i !== active }), 380)
            }}
          />
        )}
      </AnimatePresence>
    </>
  )
}

export default function Navigation() {
  return (
    <>
      <ProgressLine />
      <Rail />
      <Dock />
      <div className="glass fixed bottom-6 left-6 z-50 hidden rounded-full lg:block">
        <MusicPlayer panelClass="left-0" />
      </div>
    </>
  )
}
