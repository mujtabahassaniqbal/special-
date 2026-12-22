const SHAPES = {
  heart: 'M12 21C5 15.600 2 12.400 2 8.500 2 5.500 4.300 3.300 7.100 3.300c2 0 3.800 1.100 4.900 2.900 1.100-1.800 2.900-2.900 4.900-2.900 2.800 0 5.100 2.200 5.100 5.200 0 3.900-3 7.100-10 12.500z',
  star: 'M12 0c.9 7.200 4.300 11 12 12-7.700 1-11.100 4.800-12 12-.9-7.200-4.300-11-12-12C7.700 11 11.100 7.200 12 0z',
  petal: 'M12 23C3 17 2 7 12 1c10 6 9 16 0 22z',
}
const COLORS = ['#C987A1', '#EAB8C8', '#D7B78B', '#F8DDE5']

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Sends small shapes outwards from a point, then cleans up after itself.
 * `root` should be the open <dialog> when bursting on top of one.
 */
export function burst(
  x,
  y,
  { count = 16, spread = 150, size = 20, shape = 'heart', colors = COLORS, rise = 60, root = document.body } = {},
) {
  if (reducedMotion()) return
  for (let i = 0; i < count; i++) {
    const s = size * (0.55 + Math.random() * 0.8)
    const el = document.createElement('div')
    el.setAttribute('aria-hidden', 'true')
    el.style.cssText = `position:fixed;left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;pointer-events:none;z-index:90;opacity:0`
    el.innerHTML = `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="${SHAPES[shape]}" fill="${colors[i % colors.length]}"/></svg>`
    root.appendChild(el)

    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.6
    const reach = spread * (0.45 + Math.random() * 0.65)
    const dx = Math.cos(angle) * reach
    const dy = Math.sin(angle) * reach - rise
    const spin = (Math.random() - 0.5) * 120
    el.animate(
      [
        { transform: 'translate(0,0) scale(0.2)', opacity: 0 },
        { transform: `translate(${dx * 0.7}px,${dy * 0.8}px) scale(1) rotate(${spin / 2}deg)`, opacity: 1, offset: 0.35 },
        { transform: `translate(${dx}px,${dy - rise * 0.6}px) scale(0.7) rotate(${spin}deg)`, opacity: 0 },
      ],
      { duration: 1300 + Math.random() * 700, easing: 'cubic-bezier(0.16,1,0.3,1)' },
    ).onfinish = () => el.remove()
  }
}

/** Bursts from the centre of an element. */
export function burstFrom(el, options) {
  if (!el) return
  const r = el.getBoundingClientRect()
  burst(r.left + r.width / 2, r.top + r.height / 2, options)
}
