import { useState } from 'react'
import { motion } from 'framer-motion'
import { stars } from '../../data/content.js'
import { constellation, heartStars } from '../../lib/constellation.js'
import Section from '../layout/Section.jsx'
import Ambience from '../effects/Ambience.jsx'
import Reveal from '../ui/Reveal.jsx'
import Words from '../ui/Words.jsx'

const PAD = 1.6
const HEIGHT = 17
const STEP = 0.3 // seconds between one stroke starting and the next

const first = constellation(stars.names[0])
const second = constellation(stars.names[1])
const groups = [
  { ...first, color: '#fff4dc' },
  { ...heartStars, color: '#f3b3c6' },
  { ...second, color: '#fff4dc' },
].map((group, i, all) => ({
  ...group,
  // Each group waits for the ones before it to finish.
  start: 1.4 + all.slice(0, i).reduce((sum, g) => sum + g.strokes.length * STEP + 0.5, 0),
}))

const toPath = (points) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')

/** Stars appear first, then lines travel from one to the next. */
function StarGroup({ width, strokes, color, start }) {
  return (
    <svg
      viewBox={`${-PAD} ${-PAD} ${width + PAD * 2} ${HEIGHT}`}
      className="block overflow-visible"
      style={{ width: `calc(${width + PAD * 2} * var(--unit))` }}
      fill="none"
      aria-hidden="true"
    >
      {strokes.map((points, s) => {
        const delay = start + s * STEP
        return (
          <g key={s}>
            {points.length > 1 &&
              [
                { strokeWidth: 0.9, strokeOpacity: 0.16 },
                { strokeWidth: 0.17, strokeOpacity: 0.95 },
              ].map((line) => (
                <motion.path
                  key={line.strokeWidth}
                  d={toPath(points)}
                  stroke={color}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  {...line}
                  variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1 } }}
                  transition={{
                    pathLength: { duration: 0.35 + points.length * 0.16, delay, ease: 'easeInOut' },
                    opacity: { duration: 0.1, delay },
                  }}
                />
              ))}
            {points.map(([x, y], i) => (
              <motion.g
                key={i}
                variants={{ hidden: { opacity: 0, scale: 0 }, show: { opacity: 1, scale: 1 } }}
                transition={{ duration: 0.9, delay: ((s * 7 + i * 3) % 11) * 0.1 }}
              >
                <circle cx={x} cy={y} r="1" fill="url(#name-star)" />
                <circle cx={x} cy={y} r={(s + i) % 3 ? 0.24 : 0.34} fill="#fff" className="anim-twinkle" style={{ animationDelay: `${-(s + i * 1.3)}s` }} />
              </motion.g>
            ))}
          </g>
        )
      })}
    </svg>
  )
}

export default function NamesInStars() {
  const [round, setRound] = useState(0)

  return (
    <Section id="stars" className="bg-[radial-gradient(70%_30rem_at_50%_55%,rgb(110_74_120/0.65)_0%,transparent_100%),linear-gradient(#1d1430,#2c1c42_50%,#4b2d52)] text-cream">
      <Ambience stars={130} glows={12} glow="#FFF0D8" />
      <div className="relative mx-auto flex min-h-svh max-w-[90rem] flex-col items-center justify-center px-6 pt-24 pb-40 text-center lg:pt-32">
        <Words
          lines={[
            { text: stars.heading[0], className: 'type-lead' },
            { text: stars.heading[1], className: 'type-title mt-1 text-[#f3e2c6]' },
          ]}
        />
        <Reveal as="p" className="type-body mt-6 max-w-[34ch] text-balance">
          {stars.intro}
        </Reveal>

        <svg className="absolute size-0" aria-hidden="true">
          <defs>
            <radialGradient id="name-star">
              <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
              <stop offset="0.3" stopColor="#ffe9c4" stopOpacity="0.45" />
              <stop offset="1" stopColor="#ffe9c4" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>

        <motion.div
          key={round}
          role="img"
          aria-label={`Stars joining together to write ${stars.names[0]}, a heart, and ${stars.names[1]}`}
          className="mt-8 flex flex-col items-center gap-1 [--unit:min(1.85vw,0.62rem)] lg:mt-20 lg:flex-row lg:gap-[calc(1.5*var(--unit))] lg:[--unit:min(0.86vw,0.8rem)]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
        >
          {groups.map((group, i) => (
            <StarGroup key={i} {...group} />
          ))}
        </motion.div>

        <Reveal className="mt-5 lg:mt-12" delay={0.3}>
          <button
            onClick={() => setRound((r) => r + 1)}
            className="min-h-12 rounded-full border border-cream/40 px-7 type-action transition-colors duration-500 hover:bg-cream hover:text-burgundy"
          >
            {stars.again}
          </button>
        </Reveal>
      </div>
    </Section>
  )
}
