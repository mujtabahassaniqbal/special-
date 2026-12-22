import { motion } from 'framer-motion'
import HeartShape from './HeartShape.jsx'

const TONES = {
  blush: { back: '#E3A5B9', side: '#F6D3DD', front: '#F8DDE5', flap: '#F3CBD7', inner: '#D995AC', seal: '#603849', mark: '#F8DDE5' },
  cream: { back: '#E5CFB6', side: '#FBEEE1', front: '#FFF9F4', flap: '#F8E8D8', inner: '#DDBF98', seal: '#C987A1', mark: '#FFF9F4' },
  lavender: { back: '#BFABDD', side: '#DFD3F0', front: '#E9E0F5', flap: '#D8CAEC', inner: '#B49DD6', seal: '#603849', mark: '#E9E0F5' },
  rose: { back: '#B8728D', side: '#E0A3B7', front: '#EAB8C8', flap: '#DB9BB0', inner: '#A9627D', seal: '#FFF9F4', mark: '#A9627D' },
  wine: { back: '#3D202D', side: '#6F4356', front: '#7B4C60', flap: '#603849', inner: '#4B2937', seal: '#D7B78B', mark: '#603849' },
}

/**
 * The envelope used all over the site. It fills the width of its parent.
 * Children are what sits on the letter inside; `lift` is how far the letter rises when opened.
 */
export default function Envelope({ tone = 'blush', open = false, lift = '-52%', children, className = '' }) {
  const c = TONES[tone]
  return (
    <div className={`relative aspect-[3/2] w-full ${className}`} aria-hidden="true">
      <div className="absolute inset-0 rounded-[4%]" style={{ background: c.inner }} />

      <motion.div
        className="absolute inset-x-[6%] top-[7%] z-10 h-[86%] rounded-[3%] bg-linear-to-b from-white to-[#fbeee3] shadow-[0_2px_12px_rgb(96_56_73/0.2)]"
        initial={false}
        animate={{ y: open ? lift : '0%' }}
        transition={{ duration: 1, delay: open ? 0.45 : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex h-[62%] items-center justify-center">{children}</div>
      </motion.div>

      <svg viewBox="0 0 300 200" className="absolute inset-0 z-20 size-full" preserveAspectRatio="none">
        <path d="M0 8Q0 2 5 5L156 112 5 197Q0 199 0 192Z" fill={c.side} />
        <path d="M300 8Q300 2 295 5L144 112 295 197Q300 199 300 192Z" fill={c.side} />
        <path d="M4 198Q-1 195 5 191L138 97Q150 89 162 97L295 191Q301 195 296 198Q294 200 288 200H12Q6 200 4 198Z" fill={c.front} stroke={c.back} strokeOpacity="0.4" strokeWidth="0.8" />
      </svg>

      <motion.div
        className={`absolute inset-x-0 top-0 h-[64%] origin-top ${open ? '' : 'drop-shadow-[0_3px_4px_rgb(61_32_45/0.2)]'}`}
        initial={false}
        animate={{ rotateX: open ? 180 : 0, zIndex: open ? 5 : 30 }}
        transition={{
          rotateX: { duration: 0.8, ease: [0.45, 0, 0.2, 1] },
          zIndex: { duration: 0, delay: open ? 0.4 : 0.35 },
        }}
        style={{ transformPerspective: 900 }}
      >
        <svg viewBox="0 0 300 128" className="size-full overflow-visible" preserveAspectRatio="none">
          <path d="M3 5Q0 0 9 0H291Q300 0 297 5L164 121Q150 133 136 121Z" fill={open ? c.inner : c.flap} stroke={c.back} strokeOpacity="0.8" strokeWidth="0.9" style={{ transition: 'fill .4s .25s' }} />
        </svg>
      </motion.div>

      <motion.div
        className="absolute top-[58%] left-1/2 z-40 aspect-square w-[17%] rounded-[47%_53%_52%_48%/52%_47%_53%_48%] shadow-[inset_0_2px_3px_rgb(255_255_255/0.35),inset_0_-3px_5px_rgb(61_32_45/0.25),0_4px_10px_rgb(61_32_45/0.3)]"
        style={{ background: c.seal, x: '-50%', y: '-50%' }}
        initial={false}
        animate={{ scale: open ? 0.3 : 1, opacity: open ? 0 : 1, rotate: open ? 25 : 0 }}
        transition={{ duration: 0.35 }}
      >
        <HeartShape className="absolute inset-[27%] h-auto w-[46%]" style={{ color: c.mark }} />
      </motion.div>
    </div>
  )
}
