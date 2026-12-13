import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { DIRS, numGrid } from '../viz/graph'

export const maxAreaOfIsland: Problem = {
  id: 695,
  slug: 'max-area-of-island',
  title: 'Max Area of Island',
  difficulty: 'Medium',
  category: 'Graphs',
  prompt: 'In a grid of 0s (water) and 1s (land), return the area of the largest island (land connected horizontally or vertically), or 0 if there is none.',
  intuition: 'This is Number of Islands, except the flood fill returns a count. area(r, c) is 0 for water, already-visited cells or off-grid positions. Otherwise mark the cell visited and return 1 plus the areas of its four neighbours. Take the maximum over every starting cell.',
  steps: ['area(r, c): out of bounds or not land → 0.', 'Mark the cell visited (set it to 0).', 'Return 1 + the four neighbours\' areas.', 'Answer: the max over all cells.'],
  time: 'O(R·C)',
  space: 'O(R·C) recursion in the worst case',
  concepts: ['grid-dfs', 'dfs-recursion'],
  pitfalls: ['Mark the cell before recursing, or neighbours count each other again.'],
  code: `def maxAreaOfIsland(grid):
    R, C = len(grid), len(grid[0])
    def area(r, c):
        if not (0 <= r < R and 0 <= c < C) or grid[r][c] != 1:
            return 0
        grid[r][c] = 0                 # mark visited
        return 1 + sum(area(r + dr, c + dc)
                       for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)))
    return max((area(r, c) for r in range(R) for c in range(C)), default=0)`,
  examples: [{ label: 'Classic', input: { grid: [[0, 0, 1, 0, 0, 1], [1, 1, 1, 0, 0, 1], [0, 1, 0, 0, 1, 1], [0, 0, 0, 0, 1, 0], [1, 1, 0, 0, 1, 0]] } }],
  visualize(input) {
    const g = numGrid(input, 'grid', 6, 7).map((r) => [...r])
    if (g.flat().some((x) => x !== 0 && x !== 1)) throw new Error('grid may only contain 0 and 1')
    const R = g.length, C = g[0].length
    const { frames, push } = recorder()
    const label: (string | number)[][] = g.map((r) => r.map((x) => x))
    const tones: Record<string, Tone> = {}
    g.forEach((row, r) => row.forEach((x, c) => { if (!x) tones[`${r},${c}`] = 'muted' }))
    let best = 0, cur = 0
    const snap = (note: string, line: number, at?: [number, number]) => push({ note, line, grids: [{ cells: label, tones: { ...tones, ...(at ? { [`${at[0]},${at[1]}`]: 'active' as Tone } : {}) } }], vars: { 'current area': cur, best } })
    const area = (r: number, c: number): number => {
      if (r < 0 || r >= R || c < 0 || c >= C || g[r][c] !== 1) return 0
      g[r][c] = 0; cur++; label[r][c] = cur; tones[`${r},${c}`] = 'compare'
      snap(`Visit (${r},${c}): cell #${cur} of this island.`, 6, [r, c])
      let s = 1
      for (const [dr, dc] of DIRS) s += area(r + dr, c + dc)
      return s
    }
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (g[r][c] === 1) {
      cur = 0
      const a = area(r, c)
      if (a > best) Object.keys(tones).forEach((k) => { if (tones[k] === 'found') tones[k] = 'muted' })
      Object.keys(tones).forEach((k) => { if (tones[k] === 'compare') tones[k] = a > best ? 'found' : 'muted' })
      const was = best
      best = Math.max(best, a)
      snap(a > was ? `This island has area ${a}: the largest so far.` : `This island has area ${a}, which doesn't beat ${best}.`, 9)
    }
    snap(`Max area = ${best}.`, 9)
    frames[frames.length - 1].vars = { result: best }
    return frames
  },
}
