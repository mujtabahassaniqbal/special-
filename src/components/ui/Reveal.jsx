import { motion } from 'framer-motion'

/** Fades and lifts its children in the first time they are scrolled to. */
export default function Reveal({ as = 'div', delay = 0, y = 28, amount = 0.35, children, ...props }) {
  const Tag = motion[as]
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </Tag>
  )
}
