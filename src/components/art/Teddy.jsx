import { motion } from 'framer-motion'
import { HEART_PATH } from './HeartShape.jsx'

const FUR = '#D9B48C'
const FUR_DARK = '#B98C62'
const FUR_LIGHT = '#F5E4CD'

const spring = { type: 'spring', stiffness: 90, damping: 9 }

/** Hand-drawn teddy. `mood` is null, 'hug', 'kiss' or 'talk'. */
export default function Teddy({ mood, className = '' }) {
  const hugging = mood === 'hug'
  const kissed = mood === 'kiss'
  const eyesClosed = hugging || kissed

  return (
    <motion.svg
      viewBox="0 0 400 450"
      className={className}
      role="img"
      aria-label="A teddy bear holding a heart"
      animate={{ scale: hugging ? 1.07 : 1, rotate: mood === 'talk' ? -3 : 0 }}
      transition={spring}
      style={{ overflow: 'visible' }}
    >
      <defs>
        <radialGradient id="fur" cx="42%" cy="32%" r="75%">
          <stop offset="0" stopColor="#EBCFAE" />
          <stop offset="0.6" stopColor={FUR} />
          <stop offset="1" stopColor="#C79B70" />
        </radialGradient>
        <radialGradient id="belly" cx="50%" cy="40%" r="60%">
          <stop offset="0" stopColor="#FBF0E0" />
          <stop offset="1" stopColor={FUR_LIGHT} />
        </radialGradient>
        <radialGradient id="teddy-heart" cx="35%" cy="25%" r="85%">
          <stop offset="0" stopColor="#E9A4BA" />
          <stop offset="0.55" stopColor="#C0708F" />
          <stop offset="1" stopColor="#8A4560" />
        </radialGradient>
      </defs>

      <ellipse cx="200" cy="432" rx="140" ry="13" fill="#603849" opacity="0.16" />

      {/* Body */}
      <ellipse cx="200" cy="315" rx="103" ry="108" fill="url(#fur)" />
      <ellipse cx="200" cy="328" rx="68" ry="76" fill="url(#belly)" />

      {/* Legs */}
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${200 + side * 88} 392)`}>
          <ellipse rx="49" ry="42" fill="url(#fur)" stroke={FUR_DARK} strokeOpacity="0.3" />
          <ellipse cx={side * 5} cy="4" rx="28" ry="25" fill="url(#belly)" />
          <path transform={`translate(${side * 5 - 11} -6) scale(0.22)`} d={HEART_PATH} fill="#EAB8C8" />
        </g>
      ))}

      {/* Head */}
      <motion.g
        animate={{ rotate: mood === 'talk' ? 8 : 0, y: hugging ? 8 : 0 }}
        transition={spring}
        style={{ transformOrigin: '50% 85%' }}
      >
        {[-1, 1].map((side) => (
          <g key={side}>
            <circle cx={200 + side * 78} cy="66" r="37" fill="url(#fur)" />
            <circle cx={200 + side * 77} cy="69" r="21" fill="#EDB9C4" />
          </g>
        ))}
        <ellipse cx="200" cy="135" rx="109" ry="98" fill="url(#fur)" />
        <path d="M200 38v26M190 41q3 12 1 20M210 41q-3 12-1 20" stroke={FUR_DARK} strokeOpacity="0.45" strokeWidth="2.500" strokeLinecap="round" fill="none" />

        {/* Cheeks */}
        <motion.g animate={{ opacity: eyesClosed ? 0.95 : 0.5 }}>
          <ellipse cx="127" cy="162" rx="20" ry="13" fill="#E79DB3" />
          <ellipse cx="273" cy="162" rx="20" ry="13" fill="#E79DB3" />
        </motion.g>

        {/* Muzzle */}
        <ellipse cx="200" cy="170" rx="47" ry="37" fill="url(#belly)" />
        <path d="M184 152q16-9 32 0 2 13-16 20-18-7-16-20z" fill="#603849" />
        <ellipse cx="194" cy="154" rx="5" ry="2.500" fill="#fff" opacity="0.5" />
        <path d="M200 171v10M200 181q-12 13-24 2M200 181q12 13 24 2" stroke="#603849" strokeWidth="3.500" strokeLinecap="round" fill="none" />

        {/* Eyes */}
        {eyesClosed ? (
          <path d="M142 133q13 13 26 0M232 133q13 13 26 0" stroke="#603849" strokeWidth="4.500" strokeLinecap="round" fill="none" />
        ) : (
          [155, 245].map((x) => (
            <g key={x}>
              <circle cx={x} cy="132" r="11.500" fill="#4B2937" />
              <circle cx={x + 4} cy="128" r="4" fill="#fff" />
              <circle cx={x - 4} cy="136" r="1.800" fill="#fff" opacity="0.7" />
            </g>
          ))
        )}

        {/* The kiss that lands on the forehead */}
        {kissed && (
          <motion.g
            initial={{ scale: 3, opacity: 0, y: -90 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <path transform="translate(182 76) scale(0.36)" d={HEART_PATH} fill="#B65D7C" />
          </motion.g>
        )}
      </motion.g>

      {/* Bow */}
      <g transform="translate(200 231)">
        <path d="M0 0C-20-24-50-24-53-10-55 4-50 20-37 20-22 20-10 10 0 0zM0 0C20-24 50-24 53-10 55 4 50 20 37 20 22 20 10 10 0 0z" fill="#C987A1" />
        <path d="M-10 0q-18-7-34-5M10 0q18-7 34-5" stroke="#8A4560" strokeOpacity="0.4" strokeWidth="2" fill="none" />
        <rect x="-11" y="-11" width="22" height="22" rx="8" fill="#A9627D" />
      </g>

      {/* Heart, held by both arms */}
      <g transform="translate(132 247) scale(1.36)">
        <motion.g animate={{ scale: hugging ? [1, 1.14, 1.04, 1.14, 1.06] : 1 }} transition={{ duration: 1.4 }}>
          <path d={HEART_PATH} fill="url(#teddy-heart)" />
          <path d="M17 34q0-14 12-17" stroke="#fff" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" fill="none" />
        </motion.g>
      </g>
      {[-1, 1].map((side) => (
        <motion.g
          key={side}
          animate={{ x: hugging ? side * -20 : 0, rotate: hugging ? side * 9 : 0 }}
          transition={spring}
        >
          <ellipse
            cx={200 + side * 85}
            cy="306"
            rx="30"
            ry="56"
            transform={`rotate(${side * 44} ${200 + side * 85} 306)`}
            fill="url(#fur)"
            stroke={FUR_DARK}
            strokeOpacity="0.35"
          />
        </motion.g>
      ))}
    </motion.svg>
  )
}
