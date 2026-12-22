import { Fragment } from 'react'
import { motion } from 'framer-motion'

const word = {
  hidden: { opacity: 0, y: '0.45em', rotate: 3 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } },
}

/** Text that arrives one word at a time. `lines` may carry their own class names. */
export default function Words({ as = 'h2', lines, className = '', delay = 0, stagger = 0.08, ...props }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...props}
    >
      {lines.map((line, i) => {
        const { text, className: lineClass = '' } = typeof line === 'string' ? { text: line } : line
        return (
          <Fragment key={i}>
            <span className={`block ${lineClass}`}>
              {text.split(' ').map((w, j) => (
                <Fragment key={j}>
                  {j > 0 && ' '}
                  <motion.span className="inline-block" variants={word}>
                    {w}
                  </motion.span>
                </Fragment>
              ))}
            </span>{' '}
          </Fragment>
        )
      })}
    </Tag>
  )
}
