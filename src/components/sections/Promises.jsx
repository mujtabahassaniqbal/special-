import { motion } from 'framer-motion'
import { promises } from '../../data/content.js'
import Section from '../layout/Section.jsx'
import Ambience from '../effects/Ambience.jsx'
import Words from '../ui/Words.jsx'
import { Flower, Sprig } from '../art/Flower.jsx'

const CARDS = [
  { paper: 'bg-burgundy text-cream', bloom: ['blush', 'rose'] },
  { paper: 'bg-blush', bloom: ['wine', 'cream'] },
  { paper: 'bg-lavender', bloom: ['rose', 'cream'] },
  { paper: 'bg-[#f3e2c6]', bloom: ['wine', 'blush'] },
  { paper: 'bg-rose-soft', bloom: ['cream', 'lavender'] },
  { paper: 'bg-wine text-cream', bloom: ['rose', 'lavender'] },
]
const TILT = [-1.4, 1, -0.7, 1.3, -1, 0]

function PromiseCard({ text, index }) {
  const { paper, bloom } = CARDS[index % CARDS.length]
  return (
    <li className="sticky" style={{ top: `calc(11svh + ${index * 12}px)` }}>
      <motion.div
        className={`relative flex h-[min(56svh,29rem)] flex-col justify-end overflow-hidden rounded-[2rem] p-7 shadow-[0_-6px_26px_-14px_rgb(61_32_45/0.45)] lg:p-11 ${paper}`}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        style={{ rotate: TILT[index % TILT.length] }}
      >
        <svg viewBox="0 0 200 200" className="absolute -top-8 -right-8 w-60 overflow-visible lg:w-80" aria-hidden="true">
          <Sprig x={120} y={90} rotate={-100} length={110} delay={0.2} color="#A9A58A" />
          <Sprig x={120} y={90} rotate={-150} length={95} delay={0.3} color="#B9A98F" buds />
          <Flower x={124} y={84} size={52} tone={bloom[0]} delay={0.3} rotate={index * 30} />
          <Flower x={76} y={52} size={25} tone={bloom[1]} delay={0.6} rotate={index * 17} />
          <Flower x={150} y={142} size={22} tone={bloom[1]} delay={0.7} />
        </svg>
        <p className="relative">
          <span className="type-script block text-[clamp(3.2rem,13vw,4.6rem)]">I promise</span>{' '}
          <span className="mt-2 block type-heading text-balance">{text}</span>
        </p>
      </motion.div>
    </li>
  )
}

export default function Promises() {
  return (
    <Section id="promises" className="bg-[radial-gradient(60%_40rem_at_0%_30%,#f8dde5_0%,transparent_100%),linear-gradient(#fffdfb,#fff9f4)]">
      <Ambience petals={8} glows={6} />
      <div className="relative mx-auto max-w-7xl px-5 pt-28 pb-40 lg:px-20 lg:pt-44 lg:pb-52">
        <div className="lg:grid lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div className="lg:order-2 lg:pt-[8svh]">
            <Words
              className="px-1 lg:sticky lg:top-[30svh]"
              lines={[
                { text: promises.heading[0], className: 'type-hero lg:text-[clamp(4rem,7vw,6.75rem)]' },
                { text: promises.heading[1], className: 'type-lead mt-1' },
              ]}
            />
          </div>
          <ul className="mt-14 space-y-[14svh] pb-[6svh] lg:mt-0">
            {promises.items.map((text, i) => (
              <PromiseCard key={text} text={text} index={i} />
            ))}
          </ul>
        </div>
        <Words as="p" lines={[promises.closing]} stagger={0.045} className="type-statement mx-auto mt-24 max-w-[24ch] text-center text-balance lg:mt-40" />
      </div>
    </Section>
  )
}
