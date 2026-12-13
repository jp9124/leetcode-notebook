import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { heappop, heappush, heapTree, tupleLt } from '../viz/heap'

export const kClosest: Problem = {
  id: 973,
  slug: 'k-closest-points-to-origin',
  title: 'K Closest Points to Origin',
  difficulty: 'Medium',
  category: 'Heap / Priority Queue',
  prompt: 'Return the `k` points closest to the origin (0, 0), by Euclidean distance, in any order.',
  intuition: 'Keep a max-heap of the k closest points seen so far. Its top is the farthest of them. Each new point is pushed, and if that makes k + 1, pop the farthest. Comparing squared distances avoids the square root.',
  steps: ['d = x² + y².', 'Push (−d, x, y) (negated for a max-heap).', 'If the size exceeds k, pop the farthest.', 'What remains are the k closest.'],
  time: 'O(n log k)',
  space: 'O(k)',
  concepts: ['heap'],
  pitfalls: ['Alternatives: heapq.nsmallest(k, points, key=...) or Quickselect (average O(n)).'],
  code: `import heapq

def kClosest(points, k):
    heap = []                              # max-heap (negated) of the k closest so far
    for x, y in points:
        d = x * x + y * y
        heapq.heappush(heap, (-d, x, y))
        if len(heap) > k:
            heapq.heappop(heap)            # drop the farthest
    return [[x, y] for _, x, y in heap]`,
  examples: [{ label: 'k = 2', input: { points: [[3, 3], [5, -1], [-2, 4], [1, 1], [-1, -2], [4, 0]], k: 2 } }, { label: 'k = 1', input: { points: [[1, 3], [-2, 2]], k: 1 } }],
  visualize(input) {
    const pts = input?.points
    if (!Array.isArray(pts) || pts.length < 1 || pts.length > 8 || !pts.every((p) => Array.isArray(p) && p.length === 2 && p.every((x: unknown) => Number.isInteger(x) && Math.abs(x as number) <= 20))) throw new Error('"points" must be 1–8 [x, y] integer pairs')
    const k = integer(input, 'k', 1, pts.length)
    const { frames, push } = recorder()
    type Item = [number, number, number]
    const h: Item[] = []
    const name = (x: number, y: number) => `${x},${y}`
    const nodes = ['0,0', ...pts.map(([x, y]: number[]) => name(x, y))]
    const pos = Object.fromEntries(nodes.map((n) => [n, n.split(',').map(Number) as [number, number]]))
    const dropped = new Set<string>()
    const snap = (note: string, line: number, cur?: string) => {
      const tones: Record<string, Tone> = { '0,0': 'muted' }
      dropped.forEach((d) => (tones[d] = 'bad'))
      h.forEach(([, x, y]) => (tones[name(x, y)] = 'found'))
      if (cur) tones[cur] = 'active'
      push({ note, line, graphs: [{ label: 'plane (green = kept, red = dropped)', nodes, edges: [], pos, tones, badges: Object.fromEntries(pts.map(([x, y]: number[]) => [name(x, y), `d²=${x * x + y * y}`])) }], trees: [heapTree(h.map(([d, x, y]) => `${-d}`), 'max-heap by d² (top = farthest kept)', h.length ? { 0: 'active' } : {})] })
    }
    snap(`Keep the ${k} closest points seen so far.`, 4)
    pts.forEach(([x, y]: number[]) => {
      const d = x * x + y * y
      heappush(h, [-d, x, y], tupleLt)
      snap(`(${x}, ${y}): d² = ${d}. Push it.`, 7, name(x, y))
      if (h.length > k) { const [nd, px, py] = heappop(h, tupleLt); dropped.add(name(px, py)); snap(`More than ${k} kept: drop the farthest, (${px}, ${py}) with d² = ${-nd}.`, 9) }
    })
    snap('The heap holds the answer.', 10)
    frames[frames.length - 1].vars = { result: JSON.stringify(h.map(([, x, y]) => [x, y]).sort((a, b) => a[0] - b[0] || a[1] - b[1])) }
    return frames
  },
}
