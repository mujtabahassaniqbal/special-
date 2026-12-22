import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { apology } from '../../data/content.js'
import Section from '../layout/Section.jsx'
import Ambience from '../effects/Ambience.jsx'
import Reveal from '../ui/Reveal.jsx'
import Signature from '../ui/Signature.jsx'
import Words from '../ui/Words.jsx'
import { Flower, Sprig } from '../art/Flower.jsx'

function PressedFlowers() {
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className="absolute -top-14 -right-7 w-40 overflow-visible lg:-top-20 lg:-right-20 lg:w-64"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      aria-hidden="true"
    >
      <Sprig x={100} y={110} rotate={-70} length={105} delay={0.3} color="#B9A98F" />
      <Sprig x={100} y={110} rotate={165} length={95} delay={0.4} />
      <Sprig x={110} y={100} rotate={35} length={80} delay={0.5} buds />
      <Flower x={104} y={104} size={48} tone="rose" delay={0.6} />
      <Flower x={56} y={128} size={25} tone="cream" delay={0.9} rotate={20} />
      <Flower x={136} y={148} size={29} tone="lavender" delay={1} />
    </motion.svg>
  )
}

export default function Apology() {
  const paper = useRef(null)
  const { scrollYProgress } = useScroll({ target: paper, offset: ['start 1.05', 'start 0.45'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [-38, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.93, 1])

  return (
    <Section id="sorry" className="bg-[radial-gradient(70%_30rem_at_10%_10%,#f8dde5_0%,transparent_100%),linear-gradient(#fff9f4,#fdf0e8)]">
      <Ambience petals={9} glows={8} />
      <div className="relative mx-auto grid max-w-7xl gap-20 px-5 pt-28 pb-40 lg:grid-cols-[0.85fr_1fr] lg:gap-16 lg:px-20 lg:pt-44 lg:pb-52">
        <div className="lg:sticky lg:top-[24svh] lg:self-start">
          <Words
            className="type-hero px-1 lg:text-[clamp(4rem,7vw,6.75rem)]"
            stagger={0.18}
            lines={[
              apology.heading[0],
              { text: apology.heading[1], className: 'pl-[0.35em]' },
              apology.heading[2],
            ]}
          />
        </div>

        <div ref={paper}>
          <motion.article className="paper paper-folded relative origin-top rounded-md px-7 pt-20 pb-16 sm:px-14 lg:pt-24" style={{ rotateX, scale, transformPerspective: 1400 }}>
            <PressedFlowers />
            <Reveal as="p" className="type-script text-[clamp(2.9rem,12vw,4rem)]">
              {apology.greeting}
            </Reveal>
            <div className="mt-6 space-y-6">
              {apology.paragraphs.map(({ text, emphasis }) => (
                <Reveal
                  key={text}
                  as="p"
                  y={14}
                  amount={0.6}
                  className={emphasis ? 'type-statement py-3 font-semibold text-[#8a4560]' : 'type-letter text-pretty'}
                >
                  {text}
                </Reveal>
              ))}
            </div>
            <div className="mt-12">
              <p className="type-letter">{apology.closing}</p>
              <Signature name={apology.signature} className="text-[clamp(4rem,17vw,5.6rem)]" />
            </div>
          </motion.article>
        </div>
      </div>
    </Section>
  )
}
