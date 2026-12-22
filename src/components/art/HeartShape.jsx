export const HEART_PATH =
  'M50 90C18 65 4 50 4 32 4 17 15 7 28 7c9.500 0 17.500 5.200 22 13.500C54.500 12.200 62.500 7 72 7c13 0 24 10 24 25 0 18-14 33-46 58z'

export default function HeartShape({ className = '', style }) {
  return (
    <svg viewBox="0 0 100 96" className={className} style={style} fill="currentColor" aria-hidden="true">
      <path d={HEART_PATH} />
    </svg>
  )
}
