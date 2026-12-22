// Twelve ways for a letter to arrive, one for each "Open when..." envelope.
const silk = [0.22, 1, 0.36, 1]

export const openEffects = {
  // Drifts in from far away.
  drift: {
    initial: { opacity: 0, scale: 0.3, x: 140, y: -160, rotate: 16 },
    animate: { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 },
    transition: { duration: 1.5, ease: silk },
    burst: { shape: 'heart', count: 14 },
  },
  // Trembles, then settles.
  soften: {
    initial: { opacity: 0, x: 0, scale: 0.96 },
    animate: { opacity: 1, x: [0, -12, 11, -8, 6, -3, 0], scale: 1 },
    transition: { duration: 1.3, ease: 'easeOut' },
    burst: { shape: 'petal', count: 10, spread: 110 },
  },
  // Bounces up like a grin.
  bounce: {
    initial: { opacity: 0, y: 320 },
    animate: { opacity: 1, y: 0 },
    transition: { type: 'spring', stiffness: 170, damping: 11 },
    burst: { shape: 'star', count: 18 },
  },
  // Two sides meet in the middle.
  together: {
    initial: { opacity: 0, clipPath: 'inset(0% 50% 0% 50% round 24px)' },
    animate: { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)' },
    transition: { duration: 1.4, ease: silk },
    burst: { shape: 'heart', count: 8, spread: 100 },
  },
  // Squeezes tight, then lets go.
  squeeze: {
    initial: { opacity: 0, scaleX: 1.25, scaleY: 0.9 },
    animate: { opacity: 1, scaleX: [1.25, 0.86, 1.04, 1], scaleY: [0.9, 1.07, 0.98, 1] },
    transition: { duration: 1.2, ease: 'easeInOut' },
    burst: { shape: 'heart', count: 22, size: 24 },
  },
  // Unrolls from the top like a scroll.
  unfurl: {
    initial: { opacity: 0, clipPath: 'inset(0% 0% 100% 0% round 24px)', y: -30 },
    animate: { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)', y: 0 },
    transition: { duration: 1.5, ease: silk },
    burst: { shape: 'star', count: 24, colors: ['#D7B78B', '#F3E2C6', '#FFF9F4'] },
  },
  // Sinks down slowly, half asleep.
  moonfall: {
    initial: { opacity: 0, y: -200, rotate: -7 },
    animate: { opacity: 1, y: 0, rotate: [-7, 5, -2, 0] },
    transition: { duration: 2.4, ease: 'easeOut' },
    burst: { shape: 'star', count: 8, size: 14, spread: 190, colors: ['#E9E0F5', '#FFF9F4'] },
  },
  // Opens on its fold.
  unfold: {
    initial: { opacity: 0, rotateX: -95, originY: 0, transformPerspective: 1100 },
    animate: { opacity: 1, rotateX: 0, originY: 0, transformPerspective: 1100 },
    transition: { type: 'spring', stiffness: 60, damping: 11 },
    burst: { shape: 'petal', count: 12 },
  },
  // Somersaults into place.
  tumble: {
    initial: { opacity: 0, rotate: -380, scale: 0.2 },
    animate: { opacity: 1, rotate: 0, scale: 1 },
    transition: { type: 'spring', stiffness: 80, damping: 11 },
    burst: { shape: 'star', count: 20, size: 24 },
  },
  // A circle of light widens.
  spotlight: {
    initial: { opacity: 0.4, clipPath: 'circle(0% at 50% 50%)' },
    animate: { opacity: 1, clipPath: 'circle(100% at 50% 50%)' },
    transition: { duration: 1.6, ease: 'easeInOut' },
    burst: { shape: 'star', count: 12, colors: ['#FFF9F4', '#D7B78B'] },
  },
  // Rises and grows.
  sunrise: {
    initial: { opacity: 0, y: 260, scale: 0.7 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 1.5, ease: silk },
    burst: { shape: 'star', count: 16, rise: 150, colors: ['#D7B78B', '#EAB8C8'] },
  },
  // Turns over in a shower of petals.
  petals: {
    initial: { opacity: 0, rotateY: 180, scale: 0.8, transformPerspective: 1100 },
    animate: { opacity: 1, rotateY: 0, scale: 1, transformPerspective: 1100 },
    transition: { duration: 1.5, ease: silk },
    burst: { shape: 'petal', count: 32, spread: 240, size: 24 },
  },
}
