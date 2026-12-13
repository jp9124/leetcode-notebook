import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { heappop, heappush, tupleLt } from '../viz/heap'

export const minCostConnectPoints: Problem = {
  id: 1584,
  slug: 'min-cost-to-connect-all-points',
  title: 'Min Cost to Connect All Points',
  difficulty: 'Medium',
  category: 'Advanced Graphs',
  prompt: 'Connecting two points costs their Manhattan distance |x₁−x₂| + |y₁−y₂|. Return the minimum total cost to connect all the points, so that there is a path between every pair.',
  intuition: 'This is a minimum spanning tree on the complete graph. Prim\'s algorithm grows one tree: start from any point, then repeatedly add the cheapest edge that reaches a point not yet in the tree. A min-heap of (cost, point) gives that edge, and stale entries for points already added are skipped when popped.',
  steps: ['Heap = [(0, point 0)].', 'Pop the cheapest entry. If the point is already in the tree, skip it.', 'Add the point and its cost.', 'Push (distance, j) for every point j not yet in the tree.'],
  time: 'O(n² log n)',
  space: 'O(n²)',
  concepts: ['mst', 'heap', 'greedy'],
  pitfalls: ['Lazy deletion: a point can be in the heap several times. Only its first pop counts.', 'Kruskal also works, but it sorts all n² edges first.'],
  code: `import heapq

def minCostConnectPoints(points):
    n = len(points)
    seen, total = set(), 0
    heap = [(0, 0)]                    # (cost to connect, point)
    while len(seen) < n:
        cost, i = heapq.heappop(heap)
        if i in seen:
            continue                   # stale entry
        seen.add(i)
        total += cost
        xi, yi = points[i]
        for j in range(n):
            if j not in seen:
                xj, yj = points[j]
                heapq.heappush(heap, (abs(xi - xj) + abs(yi - yj), j))
    return total`,
  examples: [{ label: 'Five points', input: { points: [[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]] } }, { label: 'Three', input: { points: [[3, 12], [-2, 5], [-4, 1]] } }],
  visualize(input) {
    const p = input?.points
    if (!Array.isArray(p) || p.length < 1 || p.length > 7 || !p.every((x) => Array.isArray(x) && x.length === 2 && x.every((v: unknown) => Number.isInteger(v) && Math.abs(v as number) <= 50)))
      throw new Error('"points" must be 1–7 [x, y] pairs with |x|, |y| ≤ 50')
    const pts = p as [number, number][]
    const n = pts.length
    const d = (i: number, j: number) => Math.abs(pts[i][0] - pts[j][0]) + Math.abs(pts[i][1] - pts[j][1])
    const nodes = pts.map((_, i) => i)
    const pos = Object.fromEntries(pts.map((q, i) => [i, q])) as Record<string, [number, number]>
    const seen = new Set<number>()
    let total = 0
    const heap: number[][] = [[0, 0, -1]]
    const tree: [number, number][] = []
    const { frames, push } = recorder()
    const snap = (note: string, line: number, extra: [number, number][] = [], at?: number) => {
      const tones: Record<string, Tone> = {}
      seen.forEach((i) => (tones[i] = 'found'))
      if (at !== undefined) tones[at] = 'active'
      const et: Record<string, Tone> = {}
      tree.forEach(([a, b]) => (et[`${a}-${b}`] = 'found'))
      extra.forEach(([a, b]) => (et[`${a}-${b}`] = 'compare'))
      const edges = [...tree, ...extra]
      push({ note, line, graphs: [{ label: 'points at their (x, y)', nodes, edges, pos, tones, edgeTones: et, weights: Object.fromEntries(edges.map(([a, b]) => [`${a}-${b}`, d(a, b)])) }], aux: [{ kind: 'list', label: 'heap, smallest first (cost:point)', items: [...heap].sort((a, b) => (tupleLt(a, b) ? -1 : 1)).slice(0, 8).map(([c, j]) => `${c}:${j}`) }], vars: { total } })
    }
    snap('Start Prim at point 0, which costs 0.', 6)
    while (seen.size < n) {
      const [cost, i, from] = heappop(heap, tupleLt)
      if (seen.has(i)) { snap(`Pop (${cost}, ${i}): point ${i} is already in the tree, so this entry is stale.`, 10, [], i); continue }
      seen.add(i); total += cost
      if (from >= 0) tree.push([from, i])
      const cand: [number, number][] = []
      for (let j = 0; j < n; j++) if (!seen.has(j)) { heappush(heap, [d(i, j), j, i], tupleLt); cand.push([i, j]) }
      snap(from >= 0 ? `Pop (${cost}, ${i}): add point ${i} through edge ${from}–${i}. Push the distances from ${i} to the points not yet in the tree.` : `Add point ${i}. Push its distance to every other point.`, 17, cand, i)
    }
    snap(`All ${n} points are connected. Total cost = ${total}.`, 18)
    frames[frames.length - 1].vars = { result: total }
    return frames
  },
}
