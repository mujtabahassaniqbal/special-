import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { openWhen } from '../../data/content.js'
import { openEffects } from '../../lib/openEffects.js'
import { burstFrom } from '../../lib/burst.js'
import Section from '../layout/Section.jsx'
import Ambience from '../effects/Ambience.jsx'
import Dialog from '../ui/Dialog.jsx'
import Reveal from '../ui/Reveal.jsx'
import Words from '../ui/Words.jsx'
import Envelope from '../art/Envelope.jsx'
import HeartShape from '../art/HeartShape.jsx'

const TONES = ['cream', 'rose', 'blush', 'wine', 'lavender', 'cream', 'wine', 'blush', 'rose', 'lavender', 'cream', 'wine']
const fullTitle = (e) => (e.whole ? `Open ${e.title}` : `Open when ${e.title}`)

function Letter({ envelope, onClose }) {
  const dialog = useRef(null)
  const card = useRef(null)
  const effect = openEffects[envelope.effect]

  useEffect(() => {
    const t = setTimeout(() => burstFrom(card.current, { ...effect.burst, root: dialog.current }), 350)
    return () => clearTimeout(t)
  }, [effect])

  return (
    <Dialog label={fullTitle(envelope)} onClose={onClose} dialogRef={dialog} className="items-center justify-center overflow-hidden bg-wine/75 p-5 backdrop-blur-md">
      <div ref={card} className="w-full max-w-lg">
        <motion.article
          className="paper relative max-h-[84svh] overflow-y-auto rounded-3xl px-7 pt-14 pb-10 sm:px-12"
          initial={effect.initial}
          animate={effect.animate}
          transition={effect.transition}
        >
          <button onClick={onClose} aria-label="Close letter" className="absolute top-3 right-3 flex size-12 items-center justify-center rounded-full transition-colors hover:bg-burgundy/5">
            <X size={22} strokeWidth={1.5} />
          </button>
          <h3 className="pr-8 type-heading text-balance text-[#8a4560]">{fullTitle(envelope)}</h3>
          <p className="type-letter mt-6 text-pretty">{envelope.message}</p>
          <p className="mt-8 flex items-center gap-3 type-script text-4xl">
            Mujtaba <HeartShape className="w-4 text-dusty" />
          </p>
        </motion.article>
      </div>
    </Dialog>
  )
}

export default function OpenWhen() {
  const [opening, setOpening] = useState(null)
  const [reading, setReading] = useState(null)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const open = (i) => {
    clearTimeout(timer.current)
    setOpening(i)
    timer.current = setTimeout(() => setReading(i), 950)
  }
  const close = () => {
    setReading(null)
    setOpening(null)
  }

  return (
    <Section id="open-when" className="bg-[radial-gradient(70%_40rem_at_50%_0%,#fff9f4_0%,transparent_100%),linear-gradient(#f0e7f8,#e3d5f1_55%,#efcfdb)]">
      <Ambience glows={20} petals={8} hearts={6} glow="#FFFFFF" />
      <div className="relative mx-auto max-w-7xl px-5 pt-32 pb-48 sm:px-8 lg:px-24 lg:pt-52 lg:pb-56">
        <Words
          className="text-center"
          lines={[
            { text: openWhen.heading[0], className: 'type-lead' },
            { text: openWhen.heading[1], className: 'type-title mt-1' },
          ]}
        />
        <Reveal as="p" className="type-body mx-auto mt-8 max-w-[34ch] text-center text-balance">
          {openWhen.intro}
        </Reveal>

        <ul className="mt-24 grid grid-cols-2 gap-x-5 gap-y-14 sm:grid-cols-3 lg:mt-32 lg:grid-cols-4 lg:gap-x-12 lg:gap-y-24">
          {openWhen.envelopes.map((e, i) => (
            <Reveal as="li" key={e.title} delay={(i % 4) * 0.08} amount={0.2} className={i % 2 ? 'translate-y-0 pt-8' : 'pb-8'}>
              <button onClick={() => open(i)} className="group block w-full text-center" aria-haspopup="dialog">
                <span className="anim-float block" style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${5.5 + (i % 4)}s`, '--tilt': `${i % 2 ? 1.5 : -1.5}deg` }}>
                  <span className="block drop-shadow-[0_16px_18px_rgb(96_56_73/0.25)] transition-transform duration-500 ease-silk group-hover:-translate-y-2 group-hover:-rotate-2">
                    <Envelope tone={TONES[i]} open={opening === i} lift="-38%">
                      <HeartShape className="w-1/6 text-dusty" />
                    </Envelope>
                  </span>
                </span>
                <span className="mt-5 block">
                  <span className="block type-label text-[#8a4560]">{e.whole ? 'Open' : 'Open when'}</span>{' '}
                  <span className="mt-0.5 block font-display text-[clamp(1.0625rem,4.4vw,1.25rem)] leading-snug font-semibold text-balance">{e.title}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>
      <AnimatePresence>
        {reading !== null && <Letter key={reading} envelope={openWhen.envelopes[reading]} onClose={close} />}
      </AnimatePresence>
    </Section>
  )
}
