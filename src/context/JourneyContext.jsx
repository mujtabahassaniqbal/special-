import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { chapters } from '../data/chapters.js'

const JourneyContext = createContext(null)
export const useJourney = () => useContext(JourneyContext)

const elementFor = (index) => document.getElementById(chapters[index].id)

function arriveAt(index, behavior) {
  const el = elementFor(index)
  if (!el) return
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior })
  el.focus({ preventScroll: true })
}

/** Tracks which chapter is on screen and moves between chapters. */
export function JourneyProvider({ children }) {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [turning, setTurning] = useState(null)
  const destination = useRef(null)

  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const line = window.innerHeight * 0.45
      let current = 0
      chapters.forEach((_, i) => {
        const el = elementFor(i)
        if (el && el.getBoundingClientRect().top <= line) current = i
      })
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Neighbouring chapters scroll into view; longer jumps turn a page over the screen.
  const goTo = useCallback(
    (index, { turnPage = false } = {}) => {
      if (index < 0 || index >= chapters.length) return
      const near = Math.abs(index - active) <= 1
      if (near && !turnPage) arriveAt(index, reduced ? 'instant' : 'smooth')
      else {
        destination.current = index
        setTurning(index)
      }
    },
    [active, reduced],
  )

  const landPage = useCallback(() => {
    // Runs when the sheet lands and again when it leaves; only the landing moves the page.
    if (destination.current === null) return
    arriveAt(destination.current, 'instant')
    destination.current = null
    setTurning(null)
  }, [])

  const value = useMemo(() => ({ active, goTo, turning, landPage }), [active, goTo, turning, landPage])
  return <JourneyContext.Provider value={value}>{children}</JourneyContext.Provider>
}
