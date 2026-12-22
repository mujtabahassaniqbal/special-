import { motion } from 'framer-motion'
import { Flower } from './Flower.jsx'
import { HEART_PATH } from './HeartShape.jsx'

const BLOOMS = [
  [80, 478, 26, 'lavender'], [150, 500, 34, 'rose'], [232, 482, 24, 'blush'], [310, 506, 32, 'wine'],
  [392, 488, 26, 'cream'], [462, 508, 34, 'rose'], [528, 494, 24, 'lavender'], [588, 512, 28, 'blush'],
  [852, 512, 28, 'cream'], [908, 494, 25, 'rose'], [972, 510, 33, 'lavender'], [1050, 490, 26, 'blush'],
  [1126, 508, 33, 'wine'], [1206, 486, 25, 'rose'], [1290, 504, 32, 'cream'], [1368, 484, 26, 'lavender'],
]
// Smaller flowers along the front of the house, which is the part a phone shows.
const DOORSTEP = [
  [548, 432, 15, 'rose'], [584, 446, 19, 'cream'], [618, 424, 14, 'lavender'], [646, 440, 16, 'blush'],
  [796, 440, 16, 'lavender'], [824, 424, 14, 'rose'], [858, 446, 19, 'blush'], [894, 432, 15, 'cream'],
]
const WINDOWS = [
  [622, 300, 46, 54], [772, 300, 46, 54], [642, 204, 36, 42], [762, 204, 36, 42],
]

function Tree({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-5 0Q-2 -40 0 -80 3 -40 6 0z" fill="#2B1830" />
      <g className="anim-sway" style={{ animationDuration: '8s' }}>
        <ellipse cx="0" cy="-112" rx="46" ry="58" fill="#4A2F52" />
        <ellipse cx="-22" cy="-88" rx="32" ry="34" fill="#402848" />
        <ellipse cx="24" cy="-92" rx="30" ry="36" fill="#553860" />
      </g>
    </g>
  )
}

/** Our little house at night. The windows light up one by one when it scrolls into view. */
export default function NightGarden({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 1440 560"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      role="img"
      aria-label="A little house with glowing windows in a night garden full of flowers"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
    >
      <defs>
        <linearGradient id="hill-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6B4470" />
          <stop offset="1" stopColor="#4A2C50" />
        </linearGradient>
        <linearGradient id="hill-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#43274A" />
          <stop offset="1" stopColor="#2A1730" />
        </linearGradient>
        <radialGradient id="house-glow">
          <stop offset="0" stopColor="#FFD9A0" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFD9A0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="path" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3D6A8" stopOpacity="0.85" />
          <stop offset="1" stopColor="#D7B78B" stopOpacity="0.12" />
        </linearGradient>
      </defs>

      <path d="M0 330Q200 240 430 310T880 280T1440 300V560H0z" fill="url(#hill-far)" />
      <Tree x={500} y={390} s={1.1} />
      <Tree x={440} y={400} s={0.75} />
      <Tree x={940} y={392} s={1.25} />
      <Tree x={1010} y={400} s={0.8} />
      <Tree x={1240} y={372} s={1.1} />
      <Tree x={200} y={372} s={1.2} />
      <path d="M0 400Q340 350 720 382T1440 392V560H0z" fill="url(#hill-near)" />

      <motion.ellipse
        cx="720" cy="310" rx="300" ry="190" fill="url(#house-glow)"
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
        transition={{ duration: 2.5, delay: 0.6 }}
      />

      {/* Chimney, with hearts instead of smoke */}
      <rect x="796" y="130" width="28" height="70" fill="#7B4C60" />
      <rect x="791" y="124" width="38" height="11" rx="3" fill="#603849" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${798 + i * 13} ${92 - i * 32}) scale(${0.2 + i * 0.07})`}>
          <path d={HEART_PATH} fill="#F8DDE5" opacity={0.85 - i * 0.2} className="anim-twinkle" style={{ animationDelay: `${i * 0.7}s` }} />
        </g>
      ))}

      {/* House */}
      <rect x="600" y="196" width="240" height="194" fill="#F1D9CF" />
      <rect x="600" y="196" width="240" height="194" fill="#603849" opacity="0.12" />
      <path d="M576 206L720 88 864 206Q868 214 858 214H582Q572 214 576 206z" fill="#8A4F67" />
      <path d="M720 88L864 206Q868 214 858 214H740z" fill="#603849" opacity="0.35" />
      <path d="M600 280H840" stroke="#603849" strokeOpacity="0.3" strokeWidth="3" />
      <g transform="translate(707 140) scale(0.26)">
        <path d={HEART_PATH} fill="#FFD9A0" />
      </g>

      {WINDOWS.map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} rx={w / 2.6} fill="#3D202D" />
          <motion.rect
            x={x} y={y} width={w} height={h} rx={w / 2.6} fill="#FFDDA6"
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            transition={{ duration: 0.8, delay: 0.7 + i * 0.45 }}
          />
          <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h * 0.52}h${w}`} stroke="#8A4F67" strokeWidth="3" />
          <rect x={x - 5} y={y + h} width={w + 10} height="7" rx="2" fill="#8A4F67" />
        </g>
      ))}

      {/* Door and path */}
      <path d="M692 390V322Q692 292 720 292T748 322V390z" fill="#603849" />
      <circle cx="739" cy="346" r="3" fill="#D7B78B" />
      <path d="M711 330q9-13 18 0v14h-18z" fill="#FFDDA6" />
      <path d="M694 390H746Q756 470 850 560H590Q684 470 694 390z" fill="url(#path)" />

      {/* Garden */}
      {[...DOORSTEP, ...BLOOMS].map(([x, y, size, tone], i) => (
        <g key={i} className="anim-sway" style={{ animationDelay: `${-i * 0.7}s` }}>
          <path d={`M${x} ${y}q${size / 6} ${size * 1.4} 0 ${size * 2.9}`} stroke="#5E6B53" strokeWidth={size / 7} fill="none" />
          <path d="M0 0q20-14 26-2-10 12-26 2z" transform={`translate(${x + 2} ${y + size * 1.4}) scale(${size / 30})`} fill="#6F7C61" />
          <Flower x={x} y={y} size={size} tone={tone} rotate={i * 23} delay={(i % 6) * 0.12} />
        </g>
      ))}
    </motion.svg>
  )
}
