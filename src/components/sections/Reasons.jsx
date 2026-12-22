import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { reasons } from '../../data/content.js'
import { burstFrom } from '../../lib/burst.js'
import Section from '../layout/Section.jsx'
import Ambience from '../effects/Ambience.jsx'
import Reveal from '../ui/Reveal.jsx'
import Words from '../ui/Words.jsx'
import LoveNote from '../ui/LoveNote.jsx'
import SecretReason from '../ui/SecretReason.jsx'

const total = reasons.notes.length

export default function Reasons() {
  const [open, setOpen] = useState(() => new Set())
  const [found, setFound] = useState(() => new Set())
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const show = (i) => {
    setOpen((s) => new Set(s).add(i))
    setFound((s) => new Set(s).add(i))
  }
  const toggle = (i, el) => {
    if (open.has(i)) {
      setOpen((s) => {
        const next = new Set(s)
        next.delete(i)
        return next
      })
      return
    }
    show(i)
    burstFrom(el, { count: 7, spread: 75, size: 14 })
  }
  const unfoldAll = () => {
    timers.current.forEach(clearTimeout)
    timers.current = reasons.notes.map((_, i) => setTimeout(() => show(i), i * 90))
  }

  const left = total - found.size

  return (
    <Section id="reasons" className="bg-[radial-gradient(60%_40rem_at_100%_0%,#e9e0f5_0%,transparent_100%),radial-gradient(70%_40rem_at_0%_60%,#f8dde5_0%,transparent_100%),linear-gradient(#fff9f4,#fdeeee)]">
      <Ambience petals={10} glows={6} />
      <div className="relative mx-auto max-w-7xl px-5 pt-28 pb-44 sm:px-8 lg:px-24 lg:pt-44 lg:pb-52">
        <div className="px-2 lg:flex lg:items-end lg:justify-between lg:gap-12">
          <Words
            lines={[
              { text: reasons.heading[0], className: 'type-lead' },
              { text: reasons.heading[1], className: 'type-hero mt-1' },
            ]}
          />
          <Reveal className="mt-8 max-w-xs lg:mt-0 lg:pb-3">
            <p className="type-body text-balance">{reasons.intro}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-3 gap-2.5 sm:grid-cols-5 sm:gap-4 lg:mt-24 lg:grid-cols-6 lg:gap-6">
          {reasons.notes.map((text, i) => (
            <LoveNote key={text} index={i} text={text} open={open.has(i)} onToggle={toggle} />
          ))}
        </ul>

        <div className="mt-8 flex min-h-12 items-center justify-between gap-4 px-2">
          <p className="type-action tabular-nums" aria-live="polite">
            {left ? `${found.size} of ${total} unfolded` : 'All thirty. And yet...'}
          </p>
          <AnimatePresence>
            {left > 0 && (
              <motion.button
                exit={{ opacity: 0 }}
                onClick={unfoldAll}
                className="min-h-12 rounded-full border border-burgundy/40 px-6 type-action transition-colors duration-300 hover:bg-burgundy hover:text-cream"
              >
                Unfold them all
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <SecretReason unlocked={left === 0} left={left} lines={reasons.secret} />
      </div>
    </Section>
  )
}
