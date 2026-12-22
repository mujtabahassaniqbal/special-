import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { HEART_PATH } from '../art/HeartShape.jsx'

/** The first breath: a heart is drawn while the fonts arrive, then the page appears. */
export default function Entrance() {
  const reduced = useReducedMotion()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let live = true
    const wait = (ms) => new Promise((r) => setTimeout(r, ms))
    const fonts = Promise.race([document.fonts?.ready ?? Promise.resolve(), wait(3500)])
    Promise.all([fonts, wait(reduced ? 300 : 2100)]).then(() => live && setReady(true))
    return () => {
      live = false
    }
  }, [reduced])

  return (
    <AnimatePresence>
      {!ready && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center gap-6 bg-cream"
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          role="status"
          aria-label="Opening your little world"
        >
          <svg viewBox="-4 -4 108 104" className="w-20 overflow-visible" fill="none" aria-hidden="true">
            <motion.path
              d={HEART_PATH}
              stroke="#C987A1"
              strokeWidth="2.500"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1, fill: ['rgba(234,184,200,0)', 'rgba(234,184,200,0)', 'rgba(234,184,200,1)'] }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
          </svg>
          <motion.p
            className="type-script text-6xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            for Zahra
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
