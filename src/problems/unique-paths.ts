import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'

export const uniquePaths: Problem = {
  id: 62,
  slug: 'unique-paths',
  title: 'Unique Paths',
  difficulty: 'Medium',
  category: 'Dynamic Programming',
  prompt: 'A robot starts at the top-left of an m × n grid and can only move right or down. How many distinct paths reach the bottom-right corner?',
  intuition: 'You can only arrive at a cell from above or from the left. So paths(r, c) = paths(r−1, c) + paths(r, c−1). The first row and first column each have exactly one path (keep going straight). Fill the rest row by row.',
  steps: [
    'Fill the grid with 1s (this sets the first row and column).',
    'For every other cell: dp[r][c] = dp[r−1][c] + dp[r][c−1].',
    'Answer: the bottom-right cell.',
  ],
  time: 'O(m·n)',
  space: 'O(m·n), or O(n) keeping one row',
  concepts: ['dynamic-programming'],
  pitfalls: ['Closed form: C(m+n−2, m−1). You choose which of the m+n−2 moves are the downward ones.'],
  code: `def uniquePaths(m, n):
    dp = [[1] * n for _ in range(m)]
    for r in range(1, m):
        for c in range(1, n):
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
    return dp[m - 1][n - 1]`,
  examples: [{ label: '3 × 7', input: { m: 3, n: 7 } }, { label: '4 × 4', input: { m: 4, n: 4 } }],
  visualize(input) {
    const m = integer(input, 'm', 1, 6), n = integer(input, 'n', 1, 8)
    const { frames, push } = recorder()
    const dp: (number | null)[][] = Array.from({ length: m }, (_, r) => Array.from({ length: n }, (_, c) => (r === 0 || c === 0 ? 1 : null)))
    push({ note: 'There is exactly one way along the top row (all right) and the left column (all down).', line: 2, grids: [{ label: 'paths to each cell', cells: dp }] })
    for (let r = 1; r < m; r++)
      for (let c = 1; c < n; c++) {
        dp[r][c] = dp[r - 1][c]! + dp[r][c - 1]!
        const tones: Record<string, Tone> = { [`${r},${c}`]: 'active', [`${r - 1},${c}`]: 'compare', [`${r},${c - 1}`]: 'compare' }
        push({ note: `From above (${dp[r - 1][c]}) + from the left (${dp[r][c - 1]}) = ${dp[r][c]}.`, line: 5, grids: [{ label: 'paths to each cell', cells: dp, tones }], vars: { r, c } })
      }
    push({ note: `${dp[m - 1][n - 1]} unique paths.`, line: 6, grids: [{ label: 'paths to each cell', cells: dp, tones: { [`${m - 1},${n - 1}`]: 'found' } }], vars: { result: dp[m - 1][n - 1]! } })
    return frames
  },
}
