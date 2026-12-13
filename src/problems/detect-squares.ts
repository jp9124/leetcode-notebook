import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const detectSquares: Problem = {
  id: 2013,
  slug: 'detect-squares',
  title: 'Detect Squares',
  difficulty: 'Medium',
  category: 'Math & Geometry',
  prompt: 'Design a structure where `add(point)` adds a point (duplicates allowed) and `count(point)` returns how many ways three stored points form an axis-aligned, positive-area square with the query point.',
  intuition: 'An axis-aligned square is fixed once you know the corner diagonal to the query. Loop over the stored points. Any (px, py) with |px − x| == |py − y| ≠ 0 is a diagonal candidate, and the other two corners must be (x, py) and (px, y). Multiply the three multiplicities, since duplicate points each count separately.',
  steps: ['add: increment the point\'s counter.', 'count: for each stored point on a diagonal, add c · cnt[(x, py)] · cnt[(px, y)].'],
  time: 'add O(1), count O(number of distinct points)',
  space: 'O(number of distinct points)',
  concepts: ['design', 'counter', 'hash-map'],
  pitfalls: ['Require px ≠ x, or you count zero-area "squares".', 'Multiply the counts. Don\'t just add 1 per square.'],
  code: `from collections import Counter

class DetectSquares:
    def __init__(self):
        self.pts = Counter()

    def add(self, point):
        self.pts[tuple(point)] += 1

    def count(self, point):
        x, y = point
        total = 0
        for (px, py), c in list(self.pts.items()):
            if abs(px - x) == abs(py - y) and px != x:   # diagonal corner
                total += c * self.pts[(x, py)] * self.pts[(px, y)]
        return total`,
  examples: [{ label: 'Classic', input: { ops: [['add', [3, 10]], ['add', [11, 2]], ['add', [3, 2]], ['count', [11, 10]], ['count', [14, 8]], ['add', [11, 2]], ['count', [11, 10]]] } }],
  visualize(input) {
    const ops = input?.ops
    if (!Array.isArray(ops) || ops.length < 1 || ops.length > 12 || !ops.every((o) => Array.isArray(o) && (o[0] === 'add' || o[0] === 'count') && Array.isArray(o[1]) && o[1].length === 2 && o[1].every((v: unknown) => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 20)))
      throw new Error('"ops" must be up to 12 ["add" | "count", [x, y]] pairs with 0 ≤ x, y ≤ 20')
    const pts = new Map<string, number>()
    const out: string[] = []
    const { frames, push } = recorder()
    const snap = (note: string, line: number, q?: [number, number], sq: [string, string][] = [], tones: Record<string, Tone> = {}) => {
      const keys = [...pts.keys()]
      const nodes = [...keys, ...(q && !pts.has(`${q[0]},${q[1]}`) ? [`${q[0]},${q[1]}`] : [])]
      push({ note, line, graphs: [{ label: 'points at their coordinates (×count)', nodes, edges: sq, pos: Object.fromEntries(nodes.map((k) => [k, k.split(',').map(Number) as [number, number]])), tones: { ...(q ? { [`${q[0]},${q[1]}`]: 'active' as Tone } : {}), ...tones }, edgeTones: Object.fromEntries(sq.map(([a, b]) => [`${a}-${b}`, 'found' as Tone])), badges: Object.fromEntries(keys.map((k) => [k, `×${pts.get(k)}`])) }], vars: { output: `[${out.join(', ')}]` } })
    }
    snap('Start empty.', 5)
    for (const [op, [x, y]] of ops as ['add' | 'count', [number, number]][]) {
      const k = `${x},${y}`
      if (op === 'add') { pts.set(k, (pts.get(k) ?? 0) + 1); out.push('null'); snap(`add(${k}): count is now ${pts.get(k)}.`, 8, [x, y]); continue }
      let total = 0
      const sq: [string, string][] = []
      const tones: Record<string, Tone> = {}
      for (const [pk, c] of [...pts]) {
        const [px, py] = pk.split(',').map(Number)
        if (Math.abs(px - x) === Math.abs(py - y) && px !== x) {
          const a = pts.get(`${x},${py}`) ?? 0, b = pts.get(`${px},${y}`) ?? 0
          if (a && b) {
            total += c * a * b
            const cs = [k, `${x},${py}`, pk, `${px},${y}`]
            cs.forEach((p) => (tones[p] = 'found'))
            sq.push([cs[0], cs[1]], [cs[1], cs[2]], [cs[2], cs[3]], [cs[3], cs[0]])
          }
        }
      }
      out.push(String(total))
      snap(`count(${k}): ${total ? `square(s) found, with the multiplicities multiplied: total ${total}` : 'no diagonal point has both other corners: 0'}.`, 16, [x, y], sq, tones)
    }
    snap(`Outputs: [${out.join(', ')}].`, 16)
    frames[frames.length - 1].vars = { result: `[${out.join(', ')}]` }
    return frames
  },
}
