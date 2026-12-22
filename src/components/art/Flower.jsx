import { motion } from 'framer-motion'

const TONES = {
  rose: ['#E3A5B9', '#EAB8C8', '#F3CEDA', '#C987A1', '#D7B78B'],
  blush: ['#F3CBD7', '#F8DDE5', '#FDEEF2', '#DDA0B4', '#D7B78B'],
  cream: ['#F5E3D3', '#FFF3E8', '#FFF9F4', '#DDBFA2', '#C987A1'],
  lavender: ['#CDBCE6', '#DDD0F0', '#EFE8F9', '#A892C8', '#F3E2C6'],
  wine: ['#8A4F67', '#A5647F', '#C987A1', '#603849', '#D7B78B'],
}

const petal = (l, w) =>
  `M0 0C${-w} ${-l * 0.28} ${-w * 1.05} ${-l * 0.95} ${-w * 0.22} ${-l}Q0 ${-l * 0.93} ${w * 0.22} ${-l}C${w * 1.05} ${-l * 0.95} ${w} ${-l * 0.28} 0 0Z`

const RINGS = [
  { n: 8, l: 50, w: 21, turn: 0, tone: 0 },
  { n: 7, l: 38, w: 18, turn: 24, tone: 1 },
  { n: 6, l: 25, w: 13, turn: 8, tone: 2 },
]

/** A layered bloom, drawn around (x, y) inside any SVG. It opens ring by ring. */
export function Flower({ x = 0, y = 0, size = 50, tone = 'rose', rotate = 0, delay = 0 }) {
  const c = TONES[tone]
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size / 50})`}>
      {RINGS.map((ring, r) => (
        <motion.g
          key={r}
          variants={{ hidden: { scale: 0, rotate: -50 }, show: { scale: 1, rotate: 0 } }}
          transition={{ duration: 1.5, delay: delay + r * 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          {Array.from({ length: ring.n }, (_, i) => (
            <path
              key={i}
              d={petal(ring.l, ring.w)}
              transform={`rotate(${ring.turn + (i * 360) / ring.n})`}
              fill={c[ring.tone]}
              stroke={c[3]}
              strokeOpacity="0.38"
              strokeWidth="0.7"
            />
          ))}
        </motion.g>
      ))}
      <motion.g
        variants={{ hidden: { scale: 0 }, show: { scale: 1 } }}
        transition={{ duration: 0.8, delay: delay + 0.6 }}
      >
        <circle r="7" fill={c[4]} />
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx="0" cy="-9.500" r="1.500" fill={c[4]} transform={`rotate(${i * 40})`} />
        ))}
      </motion.g>
    </g>
  )
}

/** A leafy stem that grows from (0, 0) upwards by `length`. */
export function Sprig({ x = 0, y = 0, rotate = 0, length = 120, color = '#A9A58A', delay = 0, buds = false }) {
  const pairs = Math.floor(length / 24)
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <motion.path
        d={`M0 0Q${length * 0.09} ${-length / 2} 0 ${-length}`}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1 } }}
        transition={{ duration: 1.3, delay }}
      />
      {Array.from({ length: pairs * 2 }, (_, i) => {
        const at = ((Math.floor(i / 2) + 0.8) / pairs) * length * 0.95
        const t = at / length
        const px = length * 0.18 * t * (1 - t)
        const s = 1 - t * 0.45
        return (
          <g key={i} transform={`translate(${px} ${-at}) rotate(${i % 2 ? 52 : -52}) scale(${s})`}>
            <motion.path
              d="M0 0C-9 -8 -8 -22 0 -30 8 -22 9 -8 0 0Z"
              fill={buds && i > pairs ? '#EAB8C8' : color}
              variants={{ hidden: { opacity: 0, scale: 0 }, show: { opacity: 0.92, scale: 1 } }}
              transition={{ duration: 0.8, delay: delay + 0.25 + i * 0.05 }}
            />
          </g>
        )
      })}
    </g>
  )
}
