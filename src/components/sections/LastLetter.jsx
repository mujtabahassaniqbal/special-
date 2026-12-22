import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { lastLetter } from '../../data/content.js'
import { useJourney } from '../../context/JourneyContext.jsx'
import { burstFrom } from '../../lib/burst.js'
import Section from '../layout/Section.jsx'
import Ambience from '../effects/Ambience.jsx'
import Reveal from '../ui/Reveal.jsx'
import Signature from '../ui/Signature.jsx'
import Words from '../ui/Words.jsx'
import Envelope from '../art/Envelope.jsx'
import HeartShape from '../art/HeartShape.jsx'

/** Slow rays of light behind the envelope, brighter once it is open. */
function Light({ open }) {
  return (
    <motion.div
      className="pointer-events-none absolute top-1/2 left-1/2 size-[56rem] -translate-1/2 lg:size-[80rem]"
      initial={false}
      animate={{ opacity: open ? 1 : 0.5, scale: open ? 1.15 : 0.85 }}
      transition={{ duration: 2.4 }}
      aria-hidden="true"
    >
      <div className="anim-turn absolute inset-0 [mask-image:radial-gradient(circle,black,transparent_62%)] bg-[repeating-conic-gradient(rgb(243_226_198/0.2)_0deg,transparent_7deg,transparent_15deg,rgb(234_184_200/0.13)_22deg,transparent_30deg)]" />
      <div className="absolute inset-[20%] rounded-full bg-[radial-gradient(circle,rgb(255_233_200/0.55),rgb(201_135_161/0.22)_38%,transparent_68%)]" />
    </motion.div>
  )
}

function LetterText({ onAgain }) {
  return (
    <article className="relative mx-auto max-w-2xl scroll-mt-16 px-1 pt-10">
      <Reveal as="p" className="text-center type-script text-[clamp(3.5rem,14.5vw,6.5rem)] text-[#f3e2c6]">
        {lastLetter.greeting}
      </Reveal>
      <div className="mt-14 space-y-9 lg:mt-20 lg:space-y-11">
        {lastLetter.paragraphs.map(({ text, emphasis }) => (
          <Reveal
            as="p"
            key={text}
            amount={0.6}
            className={emphasis ? 'type-statement text-center text-balance text-rose-soft' : 'type-letter text-pretty lg:text-[1.375rem]'}
          >
            {text}
          </Reveal>
        ))}
      </div>
      <div className="mt-20 text-center">
        <Reveal as="p" className="type-script text-[clamp(2.4rem,10vw,3.5rem)]">
          {lastLetter.closing}
        </Reveal>
        <Signature name={lastLetter.signature} className="mt-4 text-[clamp(2.6rem,12.6vw,7.5rem)] text-gold" />
      </div>
      <Reveal className="mt-20 flex justify-center">
        <button onClick={onAgain} className="min-h-14 rounded-full border border-cream/40 px-8 type-action transition-colors duration-500 hover:bg-cream hover:text-burgundy">
          {lastLetter.again}
        </button>
      </Reveal>
    </article>
  )
}

export default function LastLetter() {
  const { goTo } = useJourney()
  const [open, setOpen] = useState(false)
  const [reading, setReading] = useState(false)
  const envelope = useRef(null)
  const letter = useRef(null)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    if (!reading) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    letter.current.scrollIntoView({ behavior: calm ? 'instant' : 'smooth', block: 'start' })
  }, [reading])

  const unseal = () => {
    if (open) return
    setOpen(true)
    setTimeout(() => burstFrom(envelope.current, { count: 40, spread: 330, size: 26, rise: 120, colors: ['#D7B78B', '#F8DDE5', '#C987A1', '#FFF9F4'] }), 600)
    timer.current = setTimeout(() => setReading(true), 2200)
  }

  return (
    <Section id="last-letter" className="bg-[radial-gradient(80%_60rem_at_50%_0%,#7b4459_0%,transparent_100%),linear-gradient(#603849,#3d202d_45%,#2c1520)] text-cream">
      <Ambience stars={60} glows={26} petals={22} hearts={8} glow="#FFE9C8" colors={['#C987A1', '#EAB8C8', '#A5647F']} />
      <div className="relative px-6 pb-44 lg:pb-40">
        <div className="flex min-h-svh flex-col items-center justify-center pt-24 pb-10 text-center">
          <Words lines={[lastLetter.heading]} className="type-hero relative z-10 sm:max-w-none" />
          <div className="relative mt-[clamp(6rem,17svh,10rem)] w-[min(66vw,24rem)]">
            <Light open={open} />
            <motion.button
              ref={envelope}
              onClick={unseal}
              aria-expanded={open}
              aria-label="Open the last letter"
              className="relative block w-full"
              whileHover={open ? undefined : { scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="anim-float block drop-shadow-[0_0_50px_rgb(255_233_200/0.5)]">
                <Envelope tone="blush" open={open} lift="-56%">
                  <HeartShape className="w-1/5 text-dusty" />
                </Envelope>
              </span>
            </motion.button>
          </div>
          <motion.p className="type-body relative mt-14 max-w-[30ch] text-balance" animate={{ opacity: open ? 0 : 1 }}>
            {lastLetter.hint}
          </motion.p>
        </div>
        <div ref={letter} className="scroll-mt-10">
          {reading && <LetterText onAgain={() => goTo(0)} />}
        </div>
      </div>
    </Section>
  )
}
