import { chapters } from '../../data/chapters.js'

/** One page of the journal. Each page overlaps the one before it, like stacked paper. */
export default function Section({ id, className = '', children, folio = true }) {
  const index = chapters.findIndex((c) => c.id === id)
  const { title } = chapters[index]
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-label={title}
      className={`relative isolate overflow-clip ${index ? '-mt-10 rounded-t-[2.5rem] shadow-[0_-20px_60px_-20px_rgb(61_32_45/0.35)] lg:-mt-14 lg:rounded-t-[4rem]' : ''} ${className}`}
    >
      {folio && (
        <p className="absolute inset-x-6 top-7 z-10 flex justify-between type-label opacity-90 lg:inset-x-16 lg:top-10" aria-hidden="true">
          <span>{title}</span>
          <span>{index + 1}</span>
        </p>
      )}
      {children}
    </section>
  )
}
