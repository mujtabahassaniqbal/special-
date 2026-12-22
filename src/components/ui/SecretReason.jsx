import { useState } from 'react'
import { motion } from 'framer-motion'
import { burstFrom } from '../../lib/burst.js'
import HeartShape from '../art/HeartShape.jsx'

/** Reason thirty-one: sealed until the other thirty have been read. */
export default function SecretReason({ unlocked, left, lines }) {
  const [open, setOpen] = useState(false)

  if (open)
    return (
      <motion.div
        className="mt-12 rounded-[2rem] bg-burgundy px-6 py-20 text-center text-cream lg:py-28"
        initial={{ opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
        animate={{ opacity: 1, clipPath: 'circle(120% at 50% 50%)' }}
        transition={{ duration: 1.6 }}
        role="status"
      >
        <p className="type-script text-6xl text-gold">thirty-one</p>
        <p className="type-title mt-5">{lines[0]}</p>
        <p className="type-subhead mt-5 text-blush">{lines[1]}</p>
        <HeartShape className="anim-heartbeat mx-auto mt-10 w-12 text-dusty" />
      </motion.div>
    )

  return (
    <motion.button
      disabled={!unlocked}
      onClick={(e) => {
        burstFrom(e.currentTarget, { count: 34, spread: 260, size: 26 })
        setOpen(true)
      }}
      className="mt-12 flex w-full flex-col items-center gap-4 rounded-[2rem] border border-dashed border-dusty px-6 py-12 text-center transition-colors duration-700 enabled:border-solid enabled:border-gold enabled:bg-cream enabled:shadow-[0_30px_70px_-30px_rgb(215_183_139/0.9)] disabled:cursor-default"
    >
      <span className={unlocked ? 'anim-heartbeat' : ''}>
        <HeartShape className={`w-12 transition-colors duration-700 ${unlocked ? 'text-[#b8728d]' : 'text-rose-soft'}`} />
      </span>
      <span className="type-subhead text-balance">
        {unlocked ? 'There is one more. Open it.' : `Something is hidden here. ${left} ${left === 1 ? 'note' : 'notes'} to go.`}
      </span>
    </motion.button>
  )
}
