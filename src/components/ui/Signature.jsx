import { motion } from 'framer-motion'
import HeartShape from '../art/HeartShape.jsx'

/** Writes a name from left to right, underlines it with a flourish and dots it with a heart. */
export default function Signature({ name, className = '' }) {
  const writing = 0.8 + name.length * 0.13
  return (
    <motion.div
      className={`relative inline-block ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.7 }}
    >
      <motion.span
        className="block px-[0.15em] type-script leading-[1.25] whitespace-nowrap"
        variants={{
          hidden: { clipPath: 'inset(-20% 100% -20% 0%)' },
          show: { clipPath: 'inset(-20% -10% -20% 0%)' },
        }}
        transition={{ duration: writing, ease: [0.4, 0.1, 0.5, 1] }}
      >
        {name}
      </motion.span>
      <svg viewBox="0 0 300 34" className="-mt-[0.16em] block w-0 min-w-full overflow-visible" fill="none" aria-hidden="true">
        <motion.path
          d="M8 20C70 6 170 4 268 10c18 1 14 9 0 10-46 3-108 3-146 10"
          stroke="currentColor"
          strokeWidth="1.800"
          strokeLinecap="round"
          variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 0.75 } }}
          transition={{ duration: 1.4, delay: writing, ease: 'easeInOut', opacity: { duration: 0.1, delay: writing } }}
        />
      </svg>
      <motion.span
        className="absolute top-[0.42em] -right-[0.4em] text-dusty"
        variants={{ hidden: { scale: 0, rotate: -30 }, show: { scale: 1, rotate: 12 } }}
        transition={{ type: 'spring', stiffness: 200, damping: 10, delay: writing + 1.1 }}
      >
        <HeartShape className="block w-[0.36em]" />
      </motion.span>
    </motion.div>
  )
}
