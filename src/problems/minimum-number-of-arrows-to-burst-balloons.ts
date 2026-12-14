import type { Problem, Tone } from '../types'
import { intervalList, recorder } from '../viz/helpers'

export const findMinArrowShots: Problem = {
  id: 452,
  slug: 'minimum-number-of-arrows-to-burst-balloons',
  title: 'Minimum Number of Arrows to Burst Balloons',
  difficulty: 'Medium',
  category: 'Intervals',
  prompt: 'Each balloon covers an x-interval [start, end]. An arrow shot at x bursts every balloon with start ≤ x ≤ end. Return the minimum number of arrows needed to burst them all.',
  intuition: 'Sort by right end. The balloon that ends first must be hit by some arrow, and shooting it as far right as possible, at its end, also hits every other balloon that starts by then. Then skip all balloons that arrow already hit (start ≤ arrow) and repeat with the next one. This is the same greedy as interval scheduling: the number of arrows equals the largest set of non-overlapping balloons.',
  steps: ['Sort by end.', 'arrow = −∞. For each balloon: if start > arrow, it\'s not hit, so shoot a new arrow at its end.', 'Count the arrows.'],
  time: 'O(n log n)',
  space: 'O(1) extra',
  concepts: ['intervals', 'greedy', 'sorting'],
  pitfalls: ['Balloons that only touch ([1,2] and [2,3]) share one arrow, so the test is start > arrow, not ≥.', 'In Java, compare with Integer.compare, not a − b. The ends span the full int range, and the subtraction overflows.'],
  code: `def findMinArrowShots(points):
    points.sort(key=lambda p: p[1])     # by right end
    arrows, arrow = 0, float('-inf')
    for s, e in points:
        if s > arrow:                   # this balloon isn't hit by the last arrow
            arrows += 1
            arrow = e                   # shoot at its right end
    return arrows`,
  examples: [
    { label: 'Two arrows', input: { points: [[10, 16], [2, 8], [1, 6], [7, 12]] } },
    { label: 'Disjoint', input: { points: [[1, 2], [3, 4], [5, 6], [7, 8]] } },
    { label: 'Touching', input: { points: [[1, 2], [2, 3], [3, 4], [4, 5]] } },
  ],
  visualize(input) {
    const pts = intervalList(input, 'points', 1, 8).sort((p, q) => p[1] - q[1])
    const { frames, push } = recorder()
    let arrows = 0, arrow = -Infinity
    const tones: Record<number, Tone> = {}, tags: Record<number, string> = {}
    const snap = (note: string, line: number, i: number) => push({ note, line, intervals: [{ label: 'balloons (sorted by end)', items: pts, tones: { ...tones, ...(i >= 0 ? { [i]: tones[i] ?? 'active' } : {}) }, tags: { ...tags } }], vars: { arrows, arrow: arrow === -Infinity ? '−∞' : arrow } })
    snap('Sort the balloons by right end. No arrows yet.', 2, -1)
    pts.forEach(([s, e], i) => {
      if (s > arrow) {
        arrows++; arrow = e
        tones[i] = 'found'; tags[i] = `🏹${arrows} @${e}`
        snap(`${s} > ${arrows === 1 ? '−∞' : 'the last arrow'}: no arrow hits [${s}, ${e}], so shoot arrow ${arrows} at its end, x = ${e}.`, 7, i)
      } else {
        tones[i] = 'compare'; tags[i] = `hit by 🏹${arrows}`
        snap(`[${s}, ${e}] starts at or before ${arrow}, so arrow ${arrows} already bursts it.`, 5, i)
      }
    })
    snap(`${arrows} arrow${arrows === 1 ? '' : 's'}.`, 8, -1)
    frames[frames.length - 1].vars = { arrows, result: arrows }
    return frames
  },
}
