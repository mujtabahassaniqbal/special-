import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { garden } from '../../data/content.js'
import { burst } from '../../lib/burst.js'
import Section from '../layout/Section.jsx'
import Ambience from '../effects/Ambience.jsx'
import Reveal from '../ui/Reveal.jsx'
import Words from '../ui/Words.jsx'
import { Flower, Sprig } from '../art/Flower.jsx'

const GOAL = 10
const MOST = 40 // keeps older phones smooth if she keeps planting
const TONES = ['rose', 'lavender', 'cream', 'wine', 'blush']
const GREENS = ['#8E9B78', '#9DA886', '#7F8E6C']
// Where flowers grow when the garden is used from a keyboard.
const SPOTS = [50, 22, 76, 36, 64, 12, 88, 43, 57, 29]

const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

function Plant({ plant }) {
  const { x, y, tone, green, stem, size, tilt } = plant
  return (
    <motion.svg
      viewBox="-60 -210 120 210"
      className="pointer-events-none absolute w-28 -translate-x-1/2 -translate-y-full overflow-visible lg:w-36"
      style={{ left: `${x}%`, top: `${y}%`, zIndex: Math.round(y) }}
      initial="hidden"
      animate="show"
      aria-hidden="true"
    >
      <g transform={`rotate(${tilt})`}>
        <g className="anim-sway" style={{ animationDuration: `${4.5 + size / 20}s` }}>
          <Sprig length={stem} color={green} />
          <Flower y={-stem} size={size} tone={tone} rotate={tilt * 6} delay={0.65} />
        </g>
      </g>
    </motion.svg>
  )
}

function Butterfly({ left, top, color, delay }) {
  return (
    <motion.svg
      viewBox="-20 -16 40 32"
      className="pointer-events-none absolute z-[110] w-9 lg:w-12"
      style={{ left, top }}
      initial={{ opacity: 0, x: -120, y: 90 }}
      animate={{ opacity: 1, x: [-120, 20, -14, 0], y: [90, -20, 14, 0] }}
      transition={{ duration: 4, delay, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      {[1, -1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <g className="anim-flap">
            <path d="M0 0C4-15 18-17 18-8 18-1 8 1 0 1z" fill={color} />
            <path d="M0 1C8 1 14 4 12 10 9 15 2 10 0 3z" fill={color} opacity="0.75" />
          </g>
        </g>
      ))}
      <path d="M0-5V8" stroke="#603849" strokeWidth="1.800" strokeLinecap="round" />
    </motion.svg>
  )
}

export default function BloomingGarden() {
  const [plants, setPlants] = useState([])
  const meadow = useRef(null)
  const bloomed = plants.length >= GOAL

  const plant = (e) => {
    if (plants.length >= MOST) return
    const box = meadow.current.getBoundingClientRect()
    const tapped = e.detail > 0
    const n = plants.length
    // Flowers grow under her finger, but always out of the ground.
    const x = tapped ? clamp(((e.clientX - box.left) / box.width) * 100, 7, 93) : SPOTS[n % SPOTS.length]
    const y = tapped ? clamp(((e.clientY - box.top) / box.height) * 100, 56, 95) : 62 + ((n * 7) % 26)

    setPlants((list) => [
      ...list,
      {
        id: n,
        x,
        y,
        tone: TONES[n % TONES.length],
        green: GREENS[n % GREENS.length],
        stem: 96 + ((n * 37) % 58),
        size: 34 + ((n * 13) % 15),
        tilt: ((n * 5) % 13) - 6,
      },
    ])

    const last = n + 1 === GOAL
    burst(box.left + (x / 100) * box.width, box.top + (y / 100) * box.height - (last ? 160 : 20), {
      shape: 'petal',
      count: last ? 36 : 6,
      spread: last ? 260 : 60,
      size: last ? 24 : 13,
    })
  }

  return (
    <Section id="garden" className="bg-[linear-gradient(#fdeef0,#fff6ec_45%,#fbe6dc)]">
      <Ambience petals={12} glows={10} glow="#FFFFFF" />
      <div className="relative px-6 pt-24 text-center lg:pt-40">
        <Words
          lines={[
            { text: garden.heading[0], className: 'type-lead' },
            { text: garden.heading[1], className: 'type-title mt-1' },
          ]}
        />
        <Reveal as="p" className="type-body mx-auto mt-6 max-w-[34ch] text-balance">
          {garden.intro}
        </Reveal>

        {/* The message has its own space, so nothing jumps when it appears. */}
        <div className="mx-auto mt-6 flex min-h-28 max-w-3xl items-center justify-center lg:min-h-40" aria-live="polite">
          <AnimatePresence mode="wait">
            {bloomed ? (
              <motion.p
                key="message"
                className="type-statement text-balance text-[#8a4560]"
                initial={{ opacity: 0, y: 24, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.4, delay: 0.9 }}
              >
                {garden.message}
              </motion.p>
            ) : (
              <motion.div key="count" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                <p className="type-action tabular-nums">
                  {plants.length ? `${plants.length} of ${GOAL} flowers` : garden.hint}
                </p>
                <span className="mt-4 flex justify-center gap-2" aria-hidden="true">
                  {Array.from({ length: GOAL }, (_, i) => (
                    <span key={i} className={`size-2 rounded-full transition duration-500 ${i < plants.length ? 'scale-125 bg-[#b8728d]' : 'bg-burgundy/20'}`} />
                  ))}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div ref={meadow} className="relative isolate h-[60svh] max-h-[40rem] min-h-[25rem]">
        <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
          <defs>
            <linearGradient id="meadow-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#D5D9BE" />
              <stop offset="1" stopColor="#C2CBA8" />
            </linearGradient>
            <linearGradient id="meadow-near" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#BAC69F" />
              <stop offset="1" stopColor="#93A37B" />
            </linearGradient>
          </defs>
          <path d="M0 250Q260 170 560 230T1080 200T1440 240V600H0z" fill="url(#meadow-far)" />
          <path d="M0 320Q360 250 760 302T1440 290V600H0z" fill="url(#meadow-near)" />
        </svg>
        {plants.map((p) => (
          <Plant key={p.id} plant={p} />
        ))}
        {bloomed && (
          <>
            <Butterfly left="18%" top="26%" color="#C987A1" delay={0.8} />
            <Butterfly left="72%" top="18%" color="#B49DD6" delay={1.3} />
            <Butterfly left="50%" top="34%" color="#D7B78B" delay={1.8} />
          </>
        )}
        <button
          onClick={plant}
          aria-label={`Plant a flower. ${plants.length} planted so far`}
          className="absolute inset-0 z-[120] size-full -outline-offset-8"
        />
      </div>
      {/* Hidden under the next page's rounded edge. */}
      <div className="h-10 bg-[#93a37b] lg:h-14" />
    </Section>
  )
}
