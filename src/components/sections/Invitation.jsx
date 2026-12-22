import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { invitation } from '../../data/content.js'
import { useJourney } from '../../context/JourneyContext.jsx'
import { useMusic } from '../../context/MusicContext.jsx'
import { burstFrom } from '../../lib/burst.js'
import Section from '../layout/Section.jsx'
import Ambience from '../effects/Ambience.jsx'
import Envelope from '../art/Envelope.jsx'
import HeartShape from '../art/HeartShape.jsx'
import { Flower, Sprig } from '../art/Flower.jsx'

/** Flowers that bloom from behind the envelope. */
function Bouquet() {
  return (
    <motion.svg
      viewBox="0 0 600 400"
      className="absolute top-1/2 left-1/2 w-[168%] -translate-x-1/2 -translate-y-[54%] overflow-visible"
      initial="hidden"
      animate="show"
      aria-hidden="true"
    >
      <Sprig x={120} y={190} rotate={-62} length={135} delay={2} />
      <Sprig x={110} y={270} rotate={-102} length={125} delay={2.1} color="#B9A98F" />
      <Sprig x={180} y={130} rotate={-28} length={125} delay={2.2} buds />
      <Sprig x={480} y={190} rotate={62} length={135} delay={2} />
      <Sprig x={490} y={270} rotate={102} length={125} delay={2.1} color="#B9A98F" />
      <Sprig x={420} y={130} rotate={28} length={125} delay={2.2} buds />
      <Flower x={112} y={156} size={60} tone="blush" delay={2.5} />
      <Flower x={488} y={156} size={60} tone="lavender" delay={2.6} rotate={12} />
      <Flower x={82} y={244} size={44} tone="cream" delay={2.8} rotate={20} />
      <Flower x={518} y={244} size={44} tone="cream" delay={2.9} />
      <Flower x={122} y={318} size={54} tone="rose" delay={2.7} rotate={40} />
      <Flower x={478} y={318} size={54} tone="wine" delay={2.7} rotate={8} />
      <Flower x={190} y={88} size={44} tone="lavender" delay={3} rotate={33} />
      <Flower x={300} y={82} size={50} tone="blush" delay={3.1} rotate={15} />
      <Flower x={246} y={74} size={30} tone="cream" delay={3.2} />
      <Flower x={354} y={74} size={30} tone="wine" delay={3.2} rotate={10} />
      <Flower x={410} y={88} size={44} tone="rose" delay={3} />
    </motion.svg>
  )
}

export default function Invitation() {
  const { goTo } = useJourney()
  const { begin } = useMusic()
  const [open, setOpen] = useState(false)
  const envelope = useRef(null)

  const enter = () => {
    if (open) return
    setOpen(true)
    begin()
    setTimeout(() => burstFrom(envelope.current, { count: 26, spread: 230, size: 24 }), 550)
    setTimeout(() => goTo(1, { turnPage: true }), 1700)
    // Seal it again once she has moved on, so it can be reopened later.
    setTimeout(() => setOpen(false), 4200)
  }

  const rise = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.3, delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <Section
      id="invitation"
      folio={false}
      className="bg-[radial-gradient(90%_60%_at_50%_52%,#fff9f4_0%,transparent_70%),linear-gradient(165deg,#f8dde5_0%,#f3cedb_32%,#e9e0f5_72%,#dccdf0_100%)]"
    >
      <Ambience petals={24} hearts={9} glows={26} colors={['#EAB8C8', '#DDA0B4', '#FFF9F4', '#CDBCE6']} glow="#FFFFFF" />
      <div className="relative flex min-h-[calc(100svh+2.5rem)] flex-col items-center justify-center px-6 pt-10 pb-36 text-center lg:min-h-[calc(100svh+3.5rem)] lg:pb-24">
        <h1 className="relative z-10">
          <motion.span className="type-lead block" {...rise(2)}>
            {invitation.greeting}
          </motion.span>{' '}
          <motion.span className="type-script block text-[clamp(4.8rem,25.5vw,10rem)] leading-[1.05]" {...rise(2.2)}>
            {invitation.name}
          </motion.span>
        </h1>

        <motion.div ref={envelope} className="relative mt-[clamp(3rem,10.5svh,6.5rem)] w-[min(54vw,21rem,36svh)]" {...rise(1.8)}>
          <Bouquet />
          <div className="anim-float relative drop-shadow-[0_24px_34px_rgb(96_56_73/0.28)]">
            <Envelope tone="cream" open={open}>
              <span className="type-script text-[clamp(1.8rem,8vw,2.7rem)]">Zahra</span>
            </Envelope>
          </div>
        </motion.div>

        <motion.p className="type-letter mt-[clamp(2.5rem,6svh,4rem)] max-w-[27ch] leading-[1.6] text-balance sm:max-w-[38ch]" {...rise(2.6)}>
          {invitation.subtitle}
        </motion.p>
        <motion.div className="mt-6" {...rise(2.9)}>
          <button
            onClick={enter}
            className="group relative min-h-14 overflow-hidden rounded-full bg-burgundy px-9 type-action text-cream shadow-[0_18px_40px_-14px_rgb(96_56_73/0.8)] transition duration-500 ease-silk hover:-translate-y-0.5 active:scale-95"
          >
            <span className="absolute inset-0 origin-left scale-x-0 bg-[#7b4c60] transition-transform duration-700 ease-silk group-hover:scale-x-100" />
            <span className="relative">{invitation.button}</span>
          </button>
        </motion.div>
        <motion.p className="mt-5 flex items-center gap-2 type-label" {...rise(3.1)}>
          {invitation.note} <HeartShape className="w-3.5 text-[#b8728d]" />
        </motion.p>
      </div>
    </Section>
  )
}
