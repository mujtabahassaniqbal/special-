import { useEffect } from 'react'
import { burst } from '../lib/burst.js'

/** A few small hearts wherever an empty part of the page is tapped. */
export function useTapHearts() {
  useEffect(() => {
    const onClick = (e) => {
      if (e.target.closest('button, a, input, label, dialog')) return
      burst(e.clientX, e.clientY, { count: 4, spread: 46, size: 13 })
    }
    window.addEventListener('click', onClick)
    return () => window.removeEventListener('click', onClick)
  }, [])
}
