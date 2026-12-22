// Each letter is drawn as one or more strokes; every point is a star.
// Units: baseline y = 10, capitals start at 0, small letters at 4, tails reach 13.5.
const LETTERS = {
  M: { w: 8, strokes: [[[0, 10], [0.6, 0], [4, 6.4], [7.4, 0], [8, 10]]] },
  Z: { w: 6.4, strokes: [[[0.2, 0], [6, 0], [0, 10], [6.4, 10]]] },
  a: { w: 4.7, strokes: [[[4.5, 4.2], [2, 4], [0, 7], [1.8, 10], [4.5, 8.2]], [[4.5, 4.2], [4.7, 10]]] },
  b: { w: 4.6, strokes: [[[0, 0], [0, 10], [2.8, 10], [4.6, 7], [2.8, 4], [0, 5.4]]] },
  h: { w: 4.5, strokes: [[[0, 0], [0, 10]], [[0, 5.8], [2.4, 4], [4.4, 5.6], [4.5, 10]]] },
  j: { w: 1.6, strokes: [[[1.6, 4], [1.6, 11.6], [0, 13.5]], [[1.6, 1.6]]] },
  r: { w: 3, strokes: [[[0, 4], [0, 10]], [[0, 6.2], [1.4, 4.4], [3, 4.1]]] },
  t: { w: 3.2, strokes: [[[1.5, 1], [1.5, 8.8], [3.2, 10]], [[0, 4], [3.2, 4]]] },
  u: { w: 4.7, strokes: [[[0, 4], [0.3, 8.6], [2.3, 10], [4.5, 8.2]], [[4.5, 4], [4.7, 10]]] },
}
const GAP = 1.9

/** Turns a name into star positions and the strokes that join them. */
export function constellation(word) {
  let x = 0
  const strokes = []
  for (const letter of word) {
    const shape = LETTERS[letter]
    if (!shape) throw new Error(`No constellation for the letter "${letter}"`)
    for (const stroke of shape.strokes) strokes.push(stroke.map(([px, py]) => [px + x, py]))
    x += shape.w + GAP
  }
  return { width: x - GAP, strokes }
}

export const heartStars = {
  width: 9,
  strokes: [[[4.5, 10], [1.4, 7], [0, 4.4], [0.6, 2.2], [2.5, 1.4], [4.5, 3.4], [6.5, 1.4], [8.4, 2.2], [9, 4.4], [7.6, 7], [4.5, 10]]],
}
