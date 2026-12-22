import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { heart } from '../../data/content.js'
import Section from '../layout/Section.jsx'
import Ambience from '../effects/Ambience.jsx'
import Words from '../ui/Words.jsx'
import HeartShape, { HEART_PATH } from '../art/HeartShape.jsx'

/** The heart that glows behind the words and grows as she reads. */
function GlowingHeart({ progress }) {
  const scale = useTransform(progress, [0, 1], [0.62, 1.2])
  const opacity = useTransform(progress, [0, 0.15, 1], [0.5, 0.75, 1])
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
        <motion.div className="relative w-[min(92vw,44rem)]" style={{ scale, opacity }}>
          <div className="anim-heartbeat">
            <HeartShape className="absolute inset-0 w-full text-[#d9839f] opacity-60 blur-3xl" />
            <svg viewBox="0 0 100 96" className="relative w-full">
              <defs>
                <radialGradient id="glow-heart" cx="50%" cy="38%" r="70%">
                  <stop offset="0" stopColor="#8a4560" stopOpacity="0.35" />
                  <stop offset="0.6" stopColor="#a9627d" stopOpacity="0.5" />
                  <stop offset="1" stopColor="#f3c3d2" stopOpacity="0.8" />
                </radialGradient>
              </defs>
              <path d={HEART_PATH} fill="url(#glow-heart)" stroke="#f8dde5" strokeOpacity="0.8" strokeWidth="0.3" />
            </svg>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

const PLACEMENT = [
  'text-center max-w-[15ch] mx-auto',
  'max-w-[12ch] mr-auto',
  'max-w-[16ch] ml-auto text-right',
  'max-w-[17ch] mr-auto',
  'text-center max-w-[18ch] mx-auto',
]

export default function MyHeart() {
  const body = useRef(null)
  const { scrollYProgress } = useScroll({ target: body, offset: ['start end', 'end end'] })

  return (
    <Section id="heart" className="bg-[radial-gradient(100%_50rem_at_50%_0%,#7b4c60_0%,transparent_100%),linear-gradient(#603849,#3d202d)] text-cream">
      <GlowingHeart progress={scrollYProgress} />
      <Ambience hearts={16} glows={24} colors={['#C987A1', '#EAB8C8', '#D7B78B']} glow="#F8DDE5" />
      <div ref={body} className="relative mx-auto max-w-6xl px-6 pt-32 pb-44 lg:px-20 lg:pt-52 lg:pb-60">
        <Words
          className="text-center"
          lines={[
            { text: heart.heading[0], className: 'type-lead' },
            { text: heart.heading[1], className: 'type-hero mt-1 text-blush' },
          ]}
        />
        <ul className="mt-[24svh] space-y-[26svh]">
          {heart.statements.map((s, i) => (
            <li key={s.text} lang={s.lang}>
              <Words as="p" lines={[s.text]} stagger={0.09} className={`type-statement text-balance [text-shadow:0_2px_24px_rgb(61_32_45/0.8)] ${PLACEMENT[i % PLACEMENT.length]}`} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
