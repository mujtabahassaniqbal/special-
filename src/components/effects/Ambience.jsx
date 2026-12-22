import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

const rand = (a, b) => a + Math.random() * (b - a)
const pick = (list) => list[Math.floor(Math.random() * list.length)]

function makeGlow(color) {
  const c = document.createElement('canvas')
  c.width = c.height = 32
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16)
  grad.addColorStop(0, color)
  grad.addColorStop(0.25, color + '99')
  grad.addColorStop(1, color + '00')
  g.fillStyle = grad
  g.fillRect(0, 0, 32, 32)
  return c
}

const PATHS = {
  petal: () => new Path2D('M0 10C-8 5-9-5 0-11 9-5 8 5 0 10z'),
  heart: () => new Path2D('M0 9C-7 3.600-10 .4-10-3.500-10-6.500-7.700-8.700-4.900-8.700-2.900-8.700-1.100-7.600 0-5.800 1.100-7.600 2.900-8.700 4.900-8.700 7.700-8.700 10-6.500 10-3.500 10 .4 7 3.600 0 9z'),
}

function spawn(kind, w, h, colors) {
  const p = { kind, x: rand(0, w), y: rand(0, h), color: pick(colors), t: rand(0, 6.28), spin: rand(-0.4, 0.4) }
  if (kind === 'petal') return { ...p, vy: rand(16, 34), size: rand(0.5, 1.05), alpha: rand(0.4, 0.8) }
  if (kind === 'heart') return { ...p, vy: rand(-20, -9), size: rand(0.35, 0.8), alpha: rand(0.25, 0.5) }
  if (kind === 'star') return { ...p, vy: 0, size: rand(1, 3.5), alpha: rand(0.4, 1) }
  return { ...p, vy: rand(-10, 4), size: rand(5, 14), alpha: rand(0.35, 0.8) }
}

/**
 * Petals, hearts, glows and stars, drawn on one screen-sized canvas that follows the
 * reader through a section. It only animates while that section is visible.
 */
export default function Ambience({ petals = 0, hearts = 0, glows = 0, stars = 0, colors = ['#EAB8C8', '#F8DDE5', '#C987A1'], glow = '#F3E2C6' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const palette = colors.join()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const list = palette.split(',')
    const sprite = makeGlow(glow)
    const shapes = { petal: PATHS.petal(), heart: PATHS.heart() }
    let w = 0
    let h = 0
    let frame = 0
    let last = 0
    let visible = false
    let items = []

    const draw = (dt) => {
      ctx.clearRect(0, 0, w, h)
      for (const p of items) {
        p.t += dt
        p.y += p.vy * dt
        if (p.kind !== 'star') p.x += Math.sin(p.t * 0.7) * 11 * dt
        if (p.y > h + 24) { p.y = -20; p.x = rand(0, w) }
        if (p.y < -24) { p.y = h + 20; p.x = rand(0, w) }

        const twinkle = p.kind === 'star' || p.kind === 'glow' ? 0.55 + 0.45 * Math.sin(p.t * 1.4) : 1
        ctx.globalAlpha = p.alpha * twinkle
        if (p.kind === 'star' || p.kind === 'glow') {
          const s = p.size * (p.kind === 'star' ? 3 : 2)
          ctx.drawImage(sprite, p.x - s / 2, p.y - s / 2, s, s)
        } else {
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.kind === 'petal' ? p.t * p.spin + p.spin * 6 : Math.sin(p.t) * 0.2)
          // Petals tumble by narrowing and widening as they fall.
          ctx.scale(p.size * (p.kind === 'petal' ? 0.45 + 0.55 * Math.abs(Math.cos(p.t * 0.9)) : 1), p.size)
          ctx.fillStyle = p.color
          ctx.fill(shapes[p.kind])
          ctx.restore()
        }
      }
    }

    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      draw(dt)
      frame = requestAnimationFrame(loop)
    }
    const start = () => {
      if (frame || reduced || !visible) return
      last = performance.now()
      frame = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    const resize = () => {
      const nw = canvas.clientWidth
      const nh = canvas.clientHeight
      if (nw === w && nh === h) return
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      const widthChanged = nw !== w
      w = nw
      h = nh
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (widthChanged) {
        const density = w < 700 ? 0.55 : 1
        const make = (kind, n) => Array.from({ length: Math.round(n * density) }, () => spawn(kind, w, h, list))
        items = [...make('star', stars), ...make('glow', glows), ...make('heart', hearts), ...make('petal', petals)]
      }
      draw(0)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas.parentElement)
    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
    }
  }, [petals, hearts, glows, stars, palette, glow, reduced])

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <canvas ref={ref} className="sticky top-0 block h-svh w-full" />
    </div>
  )
}
