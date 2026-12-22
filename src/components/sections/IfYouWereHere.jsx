import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { here } from '../../data/content.js'
import { burstFrom } from '../../lib/burst.js'
import Section from '../layout/Section.jsx'
import Ambience from '../effects/Ambience.jsx'
import Reveal from '../ui/Reveal.jsx'
import Words from '../ui/Words.jsx'
import Teddy from '../art/Teddy.jsx'

const BURSTS = {
  hug: { count: 30, spread: 230, size: 28 },
  kiss: { count: 14, spread: 150, size: 18, rise: 110 },
  talk: { count: 8, spread: 170, size: 16, shape: 'star' },
}

function TypingDots() {
  return (
    <motion.span className="flex gap-1.5 py-3" exit={{ opacity: 0 }} aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="size-2.5 rounded-full bg-dusty" animate={{ y: [0, -7, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.14 }} />
      ))}
    </motion.span>
  )
}

export default function IfYouWereHere() {
  const [mood, setMood] = useState(null)
  const [typing, setTyping] = useState(false)
  const [round, setRound] = useState(0)
  const teddy = useRef(null)
  const timer = useRef(0)

  const choose = (id) => {
    clearTimeout(timer.current)
    setMood(id)
    setRound((r) => r + 1)
    setTyping(id === 'talk')
    if (id === 'talk') timer.current = setTimeout(() => setTyping(false), 1600)
    burstFrom(teddy.current, BURSTS[id])
  }

  const chosen = here.actions.find((a) => a.id === mood)

  return (
    <Section id="here" className="bg-[radial-gradient(55%_30rem_at_75%_55%,#fff9f4_0%,transparent_100%),linear-gradient(160deg,#f3c9d6,#f8dde5_50%,#f6dfcf)]">
      <Ambience hearts={14} petals={6} glows={10} glow="#FFFFFF" colors={['#C987A1', '#DDA0B4', '#FFF9F4']} />
      <div className="relative mx-auto grid max-w-7xl gap-x-16 px-6 pt-28 pb-44 lg:grid-cols-[1.1fr_0.9fr] lg:px-20 lg:pt-44 lg:pb-48">
        <Words
          className="lg:col-span-2"
          lines={[
            { text: here.heading[0], className: 'type-lead' },
            { text: here.heading[1], className: 'type-title mt-1' },
          ]}
        />

        <div className="mt-10 lg:order-2 lg:mt-4">
          <div ref={teddy} className="mx-auto w-[min(74vw,25rem)]">
            <Teddy key={mood === 'kiss' ? `kiss-${round}` : 'teddy'} mood={mood} className="w-full" />
          </div>
        </div>

        <div className="mt-10 lg:mt-20">
          <Reveal as="p" className="type-letter max-w-[36ch] text-pretty">
            {here.text[0]}
          </Reveal>
          <Reveal as="p" className="type-subhead mt-6 max-w-[30ch] text-pretty" delay={0.1}>
            {here.text[1]}
          </Reveal>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {here.actions.map((a) => (
              <button
                key={a.id}
                onClick={() => choose(a.id)}
                className={`min-h-14 rounded-full px-7 type-action transition duration-300 active:scale-95 ${mood === a.id ? 'bg-burgundy text-cream' : 'bg-white/75 ring-1 ring-burgundy/20 hover:bg-white'}`}
              >
                {a.label}
              </button>
            ))}
          </div>

          <div className="mt-6 min-h-48 max-w-lg sm:min-h-40" aria-live="polite">
            <AnimatePresence mode="wait">
              {chosen && (
                <motion.div
                  key={`${mood}-${round}`}
                  className="paper rounded-3xl rounded-tl-md px-6 py-5"
                  initial={{ opacity: 0, y: 20, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.6 }}
                >
                  {typing ? <TypingDots /> : <p className="type-letter leading-[1.65]">{chosen.message}</p>}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  )
}
