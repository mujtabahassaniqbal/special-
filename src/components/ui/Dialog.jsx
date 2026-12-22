import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

/**
 * Full-screen native dialog: focus stays inside, Escape closes it and focus returns afterwards.
 * Wrap in <AnimatePresence> so it can fade out.
 */
export default function Dialog({ label, onClose, children, className = '', dialogRef }) {
  const own = useRef(null)
  const ref = dialogRef ?? own

  useEffect(() => {
    const el = ref.current
    const opener = document.activeElement
    if (!el.open) el.showModal()
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = overflow
      el.close()
      opener?.focus?.({ preventScroll: true })
    }
  }, [ref])

  return (
    <motion.dialog
      ref={ref}
      className="sheet"
      aria-label={label}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClose={() => {
        // Some browsers skip `cancel` and close straight away.
        if (!ref.current?.open) onClose()
      }}
    >
      <div
        className={`flex min-h-full ${className}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        {children}
      </div>
    </motion.dialog>
  )
}
