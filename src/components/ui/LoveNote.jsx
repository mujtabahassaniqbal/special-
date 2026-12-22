import { motion } from 'framer-motion'
import { Flower2, Heart, Moon, Sparkle, Star } from 'lucide-react'

const PAPERS = [
  { front: 'bg-blush', back: 'bg-white' },
  { front: 'bg-lavender', back: 'bg-white' },
  { front: 'bg-burgundy text-blush', back: 'bg-blush' },
  { front: 'bg-white', back: 'bg-lavender' },
  { front: 'bg-rose-soft', back: 'bg-white' },
  { front: 'bg-[#f3e2c6]', back: 'bg-white' },
  { front: 'bg-[#d8caec]', back: 'bg-white' },
]
const MARKS = [Heart, Flower2, Star, Moon, Sparkle]
const TILT = [-1.6, 1.1, -0.6, 1.8, -1.2, 0.7, 1.4]

/** One small folded note. It turns over to show its reason. */
export default function LoveNote({ index, text, open, onToggle }) {
  const paper = PAPERS[(index * 3) % PAPERS.length]
  const Mark = MARKS[(index * 2) % MARKS.length]
  const face = 'absolute inset-0 rounded-xl p-2 backface-hidden shadow-[0_10px_24px_-12px_rgb(96_56_73/0.5)] ring-1 ring-burgundy/8 lg:rounded-2xl lg:p-4'

  return (
    <motion.li
      initial={{ opacity: 0, y: 30, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: TILT[index % TILT.length] }}
      whileHover={{ y: -6, rotate: 0, transition: { duration: 0.4 } }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay: (index % 6) * 0.06 }}
      className="aspect-[3/4]"
    >
      <button
        onClick={(e) => onToggle(index, e.currentTarget)}
        aria-expanded={open}
        aria-label={open ? `Reason ${index + 1}: ${text}` : `Unfold reason ${index + 1}`}
        className="relative block size-full rounded-xl"
      >
        <motion.span
          className="absolute inset-0 block transform-3d"
          initial={false}
          animate={{ rotateY: open ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 70, damping: 13 }}
          style={{ transformPerspective: 900 }}
        >
          <span className={`${face} ${paper.front} flex flex-col justify-between text-left`}>
            <span className="pl-1 font-display text-[clamp(2.1rem,9.5vw,3.5rem)] leading-none">{index + 1}</span>
            <Mark className="size-4 self-end lg:size-5" strokeWidth={1.3} />
          </span>
          <span className={`${face} ${paper.back} flex rotate-y-180 items-center justify-center text-center text-burgundy`}>
            <span className="font-text text-[clamp(0.75rem,3.75vw,0.9375rem)] xl:text-lg leading-[1.35] font-medium text-balance">{text}</span>
          </span>
        </motion.span>
      </button>
    </motion.li>
  )
}
