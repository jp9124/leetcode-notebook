import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { numGrid } from '../viz/graph'

export const minPathSum: Problem = {
  id: 64,
  slug: 'minimum-path-sum',
  title: 'Minimum Path Sum',
  difficulty: 'Medium',
  category: 'Multidimensional DP',
  prompt: 'Given a grid of non-negative numbers, find a path from the top-left to the bottom-right that minimises the sum of the numbers on it. You can only move right or down.',
  intuition: 'This is Unique Paths with costs: replace "+" with "min". A cell can only be entered from above or from the left, so its cheapest arrival is its own cost plus the cheaper of those two. The first row and first column have only one way in.',
  steps: ['dp[0][0] = grid[0][0].', 'First row: dp = left + cost. First column: dp = above + cost.', 'Elsewhere: dp[r][c] = min(above, left) + grid[r][c].', 'Return the bottom-right dp value.'],
  time: 'O(R·C)',
  space: 'O(R·C), or O(C) keeping one row',
  concepts: ['dynamic-programming'],
  pitfalls: ['Treat the edges separately. Taking min with an out-of-bounds 0 would undercount.'],
  code: `def minPathSum(grid):
    R, C = len(grid), len(grid[0])
    dp = [[0] * C for _ in range(R)]
    for r in range(R):
        for c in range(C):
            if r == 0 and c == 0:
                dp[r][c] = grid[0][0]
            elif r == 0:
                dp[r][c] = dp[r][c - 1] + grid[r][c]
            elif c == 0:
                dp[r][c] = dp[r - 1][c] + grid[r][c]
            else:
                dp[r][c] = min(dp[r - 1][c], dp[r][c - 1]) + grid[r][c]
    return dp[R - 1][C - 1]`,
  examples: [
    { label: '3 × 3', input: { grid: [[1, 3, 1], [1, 5, 1], [4, 2, 1]] } },
    { label: '2 × 3', input: { grid: [[1, 2, 3], [4, 5, 6]] } },
  ],
  visualize(input) {
    const grid = numGrid(input, 'grid', 5, 6)
    const R = grid.length, C = grid[0].length
    const { frames, push } = recorder()
    const dp: (number | null)[][] = grid.map((row) => row.map(() => null))
    for (let r = 0; r < R; r++)
      for (let c = 0; c < C; c++) {
        const tones: Record<string, Tone> = { [`${r},${c}`]: 'active' }
        let line: number, note: string
        if (r === 0 && c === 0) { dp[r][c] = grid[0][0]; line = 7; note = `Start: ${grid[0][0]}.` }
        else if (r === 0) { dp[r][c] = dp[r][c - 1]! + grid[r][c]; tones[`0,${c - 1}`] = 'compare'; line = 9; note = `Top row, so only from the left: ${dp[r][c - 1]} + ${grid[r][c]} = ${dp[r][c]}.` }
        else if (c === 0) { dp[r][c] = dp[r - 1][c]! + grid[r][c]; tones[`${r - 1},0`] = 'compare'; line = 11; note = `Left column, so only from above: ${dp[r - 1][c]} + ${grid[r][c]} = ${dp[r][c]}.` }
        else {
          dp[r][c] = Math.min(dp[r - 1][c]!, dp[r][c - 1]!) + grid[r][c]
          tones[dp[r - 1][c]! <= dp[r][c - 1]! ? `${r - 1},${c}` : `${r},${c - 1}`] = 'compare'
          line = 13; note = `min(above ${dp[r - 1][c]}, left ${dp[r][c - 1]}) + ${grid[r][c]} = ${dp[r][c]}.`
        }
        push({ note, line, grids: [{ label: 'grid', cells: grid, tones: { [`${r},${c}`]: 'active' } }, { label: 'cheapest cost to reach', cells: dp, tones }] })
      }
    push({ note: `The cheapest path costs ${dp[R - 1][C - 1]}.`, line: 14, grids: [{ label: 'grid', cells: grid }, { label: 'cheapest cost to reach', cells: dp, tones: { [`${R - 1},${C - 1}`]: 'found' } }], vars: { result: dp[R - 1][C - 1]! } })
    return frames
  },
}
