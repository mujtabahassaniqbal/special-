import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useJourney } from '../../context/JourneyContext.jsx'
import { chapters } from '../../data/chapters.js'

/** A sheet of paper that covers the screen, then turns away to show the chosen chapter. */
export default function PageTurn() {
  const { turning, landPage } = useJourney()
  const reduced = useReducedMotion()

  const motionProps = reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.25 } }
    : {
        initial: { x: '105%', rotateY: 0 },
        animate: { x: '0%', rotateY: 0, transition: { duration: 0.75, ease: [0.65, 0, 0.2, 1] } },
        exit: { rotateY: -102, transition: { duration: 1.1, delay: 0.55, ease: [0.6, 0, 0.3, 1] } },
      }

  return (
    <AnimatePresence>
      {turning !== null && (
        <motion.div
          key="page"
          className="fixed inset-0 z-[70] origin-left bg-linear-to-r from-[#f3dfd2] via-cream to-cream shadow-[-30px_0_80px_rgb(61_32_45/0.35)]"
          style={{ transformPerspective: 2200 }}
          onAnimationComplete={landPage}
          {...motionProps}
        >
          <div className="flex h-full flex-col items-center justify-center px-8 text-center">
            <p className="type-action text-[#8a4560]">Chapter {turning + 1}</p>
            <p className="type-title mt-4 text-balance">{chapters[turning].title}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
