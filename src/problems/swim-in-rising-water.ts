import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { DIRS, numGrid } from '../viz/graph'
import { heapTree, heappop, heappush, tupleLt } from '../viz/heap'

export const swimInWater: Problem = {
  id: 778,
  slug: 'swim-in-rising-water',
  title: 'Swim in Rising Water',
  difficulty: 'Hard',
  category: 'Advanced Graphs',
  prompt: 'In an n×n grid of distinct elevations, the water level at time t is t. You can swim between adjacent cells when both elevations are ≤ t. Return the least time at which you can get from the top-left to the bottom-right.',
  intuition: 'A path is usable once t reaches the highest cell on it, so you want the path whose maximum elevation is smallest. This is Dijkstra with "max so far" in place of "sum so far". Always expand the reachable cell with the lowest path-max. The first time the corner is popped, its value is the answer.',
  steps: ['Heap = [(grid[0][0], 0, 0)].', 'Pop the lowest (t, r, c). If it is the target, return t.', 'Push each unseen neighbour with max(t, its elevation).'],
  time: 'O(n² log n)',
  space: 'O(n²)',
  concepts: ['shortest-path', 'heap', 'grid-dfs'],
  pitfalls: ['Another approach is to binary search on t and run a BFS for each guess. It also works and makes a good follow-up.'],
  code: `import heapq

def swimInWater(grid):
    n = len(grid)
    heap = [(grid[0][0], 0, 0)]        # (highest elevation on the path, r, c)
    seen = {(0, 0)}
    while heap:
        t, r, c = heapq.heappop(heap)
        if (r, c) == (n - 1, n - 1):
            return t
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in seen:
                seen.add((nr, nc))
                heapq.heappush(heap, (max(t, grid[nr][nc]), nr, nc))`,
  examples: [
    { label: 'Spiral', input: { grid: [[0, 1, 2, 3, 4], [24, 23, 22, 21, 5], [12, 13, 14, 15, 16], [11, 17, 18, 19, 20], [10, 9, 8, 7, 6]] } },
    { label: '2×2', input: { grid: [[0, 2], [1, 3]] } },
  ],
  visualize(input) {
    const g = numGrid(input, 'grid', 5, 5)
    const n = g.length
    if (g.some((r) => r.length !== n)) throw new Error('grid must be square')
    const { frames, push } = recorder()
    const heap: number[][] = [[g[0][0], 0, 0]]
    const seen = new Set(['0,0'])
    const done = new Set<string>()
    const snap = (note: string, line: number, at?: [number, number]) => {
      const tones: Record<string, Tone> = {}
      seen.forEach((k) => (tones[k] = 'compare'))
      done.forEach((k) => (tones[k] = 'found'))
      if (at) tones[`${at[0]},${at[1]}`] = 'active'
      push({ note, line, grids: [{ label: 'elevations', cells: g, tones }], trees: [heapTree(heap.map(([t, r, c]) => `${t}:${r},${c}`), 'min-heap (t:cell)')] })
    }
    snap('Start in the top-left corner. The water must reach its elevation.', 5)
    while (heap.length) {
      const [t, r, c] = heappop(heap, tupleLt)
      done.add(`${r},${c}`)
      if (r === n - 1 && c === n - 1) { snap(`Reached the corner. The highest cell on the best path is ${t}.`, 10, [r, c]); frames[frames.length - 1].vars = { result: t }; return frames }
      const add: string[] = []
      for (const [dr, dc] of DIRS) {
        const nr = r + dr, nc = c + dc
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen.has(`${nr},${nc}`)) { seen.add(`${nr},${nc}`); heappush(heap, [Math.max(t, g[nr][nc]), nr, nc], tupleLt); add.push(`(${nr},${nc})`) }
      }
      snap(`Pop (${r},${c}) with path-max ${t}.${add.length ? ` Push ${add.join(', ')}.` : ''}`, 15, [r, c])
    }
    return frames
  },
}
