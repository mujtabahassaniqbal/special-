import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Plus } from 'lucide-react'
import { universe } from '../../data/content.js'
import Section from '../layout/Section.jsx'
import Ambience from '../effects/Ambience.jsx'
import Reveal from '../ui/Reveal.jsx'
import Words from '../ui/Words.jsx'

function Orbits() {
  return (
    <div className="pointer-events-none absolute -top-40 -right-64 size-[46rem] lg:-top-64 lg:-right-60 lg:size-[70rem]" aria-hidden="true">
      <svg viewBox="0 0 400 400" className="anim-turn size-full" fill="none" stroke="#a892c8" strokeOpacity="0.45">
        {[70, 110, 152, 196].map((r, i) => (
          <g key={r}>
            <circle cx="200" cy="200" r={r} strokeWidth="0.5" strokeDasharray={i % 2 ? '1 4' : undefined} />
            <circle cx={200 + r * Math.cos(i * 1.9 + 2)} cy={200 + r * Math.sin(i * 1.9 + 2)} r={2.5 + i} fill={['#C987A1', '#D7B78B', '#EAB8C8', '#A892C8'][i]} stroke="none" />
          </g>
        ))}
      </svg>
    </div>
  )
}

function Star({ lit }) {
  return (
    <span className="relative flex size-10 items-center justify-center" aria-hidden="true">
      <span className={`absolute inset-0 rounded-full bg-gold/60 blur-md transition-opacity duration-700 ${lit ? 'opacity-100' : 'opacity-0'}`} />
      <svg viewBox="0 0 24 24" className={`relative transition-all duration-700 ${lit ? 'w-9 rotate-45 text-[#b98c52]' : 'w-6 text-burgundy'}`} fill="currentColor">
        <path d="M12 0c.9 7.200 4.300 11 12 12-7.700 1-11.100 4.800-12 12-.9-7.200-4.300-11-12-12C7.700 11 11.100 7.200 12 0z" />
      </svg>
    </span>
  )
}

function Milestone({ item, index, open, onToggle }) {
  const right = index % 2 === 1
  const panel = `memory-${index}`
  return (
    <li className={`relative pl-14 lg:w-1/2 lg:pl-0 ${right ? 'lg:ml-auto lg:pl-16' : 'lg:pr-16 lg:text-right'}`}>
      <span className={`absolute top-0 -left-1 lg:top-1 ${right ? 'lg:-left-5' : 'lg:-right-5 lg:left-auto'}`}>
        <Star lit={open} />
      </span>
      <Reveal>
        <h3>
          <button onClick={onToggle} aria-expanded={open} aria-controls={panel} className={`group flex w-full items-start gap-4 text-left ${right ? '' : 'lg:flex-row-reverse lg:text-right'}`}>
            <span className="flex-1 lg:flex-none lg:max-w-[calc(100%-3rem)]">
              <span className="block type-label text-[#8a4560]">{item.date}</span>
              <span className="mt-1.5 block type-heading text-balance transition-colors duration-300 group-hover:text-[#8a4560]">{item.title}</span>
            </span>
            <Plus size={22} strokeWidth={1.3} className={`mt-7 shrink-0 transition-transform duration-500 ${open ? 'rotate-45' : ''}`} />
          </button>
        </h3>
        <div id={panel}>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.7 }}
              >
                <motion.p
                  className="paper mt-6 mb-4 origin-top rounded-md px-6 py-7 text-left type-letter"
                  initial={{ rotateX: -80, rotate: 0 }}
                  animate={{ rotateX: 0, rotate: right ? 1 : -1 }}
                  transition={{ duration: 1, delay: 0.1 }}
                  style={{ transformPerspective: 900 }}
                >
                  {item.memory}
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </li>
  )
}

export default function Universe() {
  const [open, setOpen] = useState(null)
  const list = useRef(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.75', 'end 0.6'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  return (
    <Section id="universe" className="bg-[linear-gradient(#e9e0f5,#f3ecfa_45%,#e4d7f3)]">
      <Orbits />
      <Ambience glows={26} hearts={5} glow="#FFFFFF" colors={['#A892C8', '#C987A1']} />
      <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-44 lg:px-20 lg:pt-52 lg:pb-52">
        <Words
          lines={[
            { text: universe.heading[0], className: 'type-lead' },
            { text: universe.heading[1], className: 'type-title mt-1' },
          ]}
        />
        <Reveal as="p" className="type-body mt-8 max-w-sm">
          {universe.intro}
        </Reveal>

        <div ref={list} className="relative mt-20 lg:mt-32">
          <div className="absolute top-4 bottom-4 left-[15px] w-px bg-burgundy/20 lg:left-1/2" />
          <motion.div className="absolute top-4 bottom-4 left-[15px] w-px origin-top bg-burgundy lg:left-1/2" style={{ scaleY }} />
          <ol className="space-y-16 lg:space-y-20">
            {universe.milestones.map((m, i) => (
              <Milestone key={m.title} item={m} index={i} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
