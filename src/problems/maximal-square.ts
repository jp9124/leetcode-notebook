import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { charGrid } from '../viz/graph'

export const maximalSquare: Problem = {
  id: 221,
  slug: 'maximal-square',
  title: 'Maximal Square',
  difficulty: 'Medium',
  category: 'Multidimensional DP',
  prompt: 'Given a binary matrix of "0"s and "1"s, return the area of the largest square containing only 1s.',
  intuition: 'Let dp[r][c] be the side of the largest all-1 square whose bottom-right corner is (r, c). That square can extend only as far as all three neighbours (above, left, above-left) allow, so dp = 1 + min of those three. The weakest neighbour limits it. Pad dp with an extra row and column of zeros so the edges need no special case.',
  steps: ['dp is (R + 1) × (C + 1) zeros. dp[r + 1][c + 1] stands for cell (r, c).', 'For each "1": dp[r + 1][c + 1] = 1 + min(dp[r][c], dp[r][c + 1], dp[r + 1][c]).', 'Track the largest side and return side².'],
  time: 'O(R·C)',
  space: 'O(R·C), or O(C) with one row',
  concepts: ['dynamic-programming'],
  pitfalls: ['The cells are strings: compare with "1", not 1.', 'Return the area, side × side, not the side.'],
  code: `def maximalSquare(matrix):
    R, C = len(matrix), len(matrix[0])
    dp = [[0] * (C + 1) for _ in range(R + 1)]
    best = 0
    for r in range(R):
        for c in range(C):
            if matrix[r][c] == '1':
                dp[r + 1][c + 1] = 1 + min(dp[r][c], dp[r][c + 1], dp[r + 1][c])
                best = max(best, dp[r + 1][c + 1])
    return best * best`,
  examples: [
    { label: '4 × 5', input: { matrix: [['1', '0', '1', '0', '0'], ['1', '0', '1', '1', '1'], ['1', '1', '1', '1', '1'], ['1', '0', '0', '1', '0']] } },
    { label: 'Checker', input: { matrix: [['0', '1'], ['1', '0']] } },
    { label: '3 × 3 block', input: { matrix: [['1', '1', '1', '0'], ['1', '1', '1', '1'], ['1', '1', '1', '1']] } },
  ],
  visualize(input) {
    const m = charGrid(input, 'matrix', 6, 7)
    if (m.flat().some((x) => x !== '0' && x !== '1')) throw new Error('matrix may only contain "0" and "1"')
    const R = m.length, C = m[0].length
    const { frames, push } = recorder()
    const dp: number[][] = Array.from({ length: R + 1 }, () => Array<number>(C + 1).fill(0))
    let best = 0, bestAt: [number, number] | null = null
    const snap = (note: string, line: number, cur?: [number, number]) => {
      const tones: Record<string, Tone> = {}
      m.forEach((row, r) => row.forEach((x, c) => { if (x === '0') tones[`${r},${c}`] = 'muted' }))
      if (bestAt) for (let r = bestAt[0] - best + 1; r <= bestAt[0]; r++) for (let c = bestAt[1] - best + 1; c <= bestAt[1]; c++) tones[`${r},${c}`] = 'found'
      if (cur) { const [r, c] = cur; if (r > 0 && c > 0) tones[`${r - 1},${c - 1}`] = 'compare'; if (r > 0) tones[`${r - 1},${c}`] = 'compare'; if (c > 0) tones[`${r},${c - 1}`] = 'compare'; tones[`${r},${c}`] = 'active' }
      push({ note, line, grids: [{ label: 'side of the largest square ending at each cell', cells: m.map((row, r) => row.map((x, c) => (x === '0' ? 0 : dp[r + 1][c + 1] || null))), tones }], vars: { best } })
    }
    snap('Scan for 1s. Each one\'s square is limited by its three upper-left neighbours.', 4)
    for (let r = 0; r < R; r++)
      for (let c = 0; c < C; c++) {
        if (m[r][c] !== '1') continue
        dp[r + 1][c + 1] = 1 + Math.min(dp[r][c], dp[r][c + 1], dp[r + 1][c])
        if (dp[r + 1][c + 1] > best) { best = dp[r + 1][c + 1]; bestAt = [r, c] }
        snap(`1 + min(${dp[r][c]}, ${dp[r][c + 1]}, ${dp[r + 1][c]}) = ${dp[r + 1][c + 1]}.`, 8, [r, c])
      }
    snap(`The largest square has side ${best}, so its area is ${best * best}.`, 10)
    frames[frames.length - 1].vars = { result: best * best }
    return frames
  },
}
