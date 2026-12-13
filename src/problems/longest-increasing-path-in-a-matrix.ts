import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { DIRS, numGrid } from '../viz/graph'

export const longestIncreasingPath: Problem = {
  id: 329,
  slug: 'longest-increasing-path-in-a-matrix',
  title: 'Longest Increasing Path in a Matrix',
  difficulty: 'Hard',
  category: '2-D Dynamic Programming',
  prompt: 'Return the length of the longest strictly increasing path in the matrix, moving up, down, left or right.',
  intuition: 'Strictly increasing moves can never loop back, so the cells form a DAG. dfs(r, c), the longest path starting at a cell, depends only on its larger neighbours. Memoize it and every cell is computed once. The answer is the max over all starting cells.',
  steps: ['dfs(r, c) = 1 + the max dfs over larger neighbours (or just 1).', 'Cache each result.', 'Take the max over every cell.'],
  time: 'O(R·C)',
  space: 'O(R·C)',
  concepts: ['memoization', 'grid-dfs', 'dynamic-programming'],
  pitfalls: ['No visited set is needed. The strict increase already rules out cycles.'],
  code: `def longestIncreasingPath(matrix):
    R, C = len(matrix), len(matrix[0])
    memo = {}
    def dfs(r, c):                     # longest increasing path starting at (r, c)
        if (r, c) in memo:
            return memo[(r, c)]
        best = 1
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and matrix[nr][nc] > matrix[r][c]:
                best = max(best, 1 + dfs(nr, nc))
        memo[(r, c)] = best
        return best
    return max(dfs(r, c) for r in range(R) for c in range(C))`,
  examples: [{ label: 'Classic', input: { matrix: [[9, 9, 4], [6, 6, 8], [2, 1, 1]] } }, { label: 'Snake', input: { matrix: [[3, 4, 5], [3, 2, 6], [2, 2, 1]] } }],
  visualize(input) {
    const g = numGrid(input, 'matrix', 5, 5)
    const R = g.length, C = g[0].length
    const memo: (number | string)[][] = g.map((r) => r.map(() => ''))
    const { frames, push } = recorder()
    const path: string[] = []
    const snap = (note: string, line: number, done?: string) => {
      const tones: Record<string, Tone> = {}
      memo.forEach((row, r) => row.forEach((v, c) => { if (v !== '') tones[`${r},${c}`] = 'muted' }))
      path.forEach((k) => (tones[k] = 'compare'))
      if (done) tones[done] = 'found'
      push({ note, line, grids: [{ label: 'matrix', cells: g, tones }, { label: 'memo: longest path from here', cells: memo, tones: done ? { [done]: 'found' } : {} }] })
    }
    const dfs = (r: number, c: number): number => {
      if (memo[r][c] !== '') return memo[r][c] as number
      path.push(`${r},${c}`)
      let best = 1
      for (const [dr, dc] of DIRS) {
        const nr = r + dr, nc = c + dc
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && g[nr][nc] > g[r][c]) best = Math.max(best, 1 + dfs(nr, nc))
      }
      path.pop()
      memo[r][c] = best
      snap(`(${r},${c}) = ${g[r][c]}: ${best === 1 ? 'no larger neighbour, so length 1' : `the best larger neighbour gives ${best}`}.`, 12, `${r},${c}`)
      return best
    }
    let ans = 0
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) ans = Math.max(ans, dfs(r, c))
    snap(`Every cell is memoized. The longest path is ${ans}.`, 14)
    frames[frames.length - 1].vars = { result: ans }
    return frames
  },
}
