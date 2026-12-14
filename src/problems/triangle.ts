import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const minimumTotal: Problem = {
  id: 120,
  slug: 'triangle',
  title: 'Triangle',
  difficulty: 'Medium',
  category: 'Multidimensional DP',
  prompt: 'Given a triangle array, return the minimum path sum from top to bottom. From index i in one row you may move to index i or i + 1 in the next row.',
  intuition: 'Going top-down, each cell has up to two parents and the bottom row has many possible endpoints. Going bottom-up is cleaner: the best path from a cell is its value plus the better of its two children\'s best paths. Start with the bottom row as is and fold upward. The apex ends up holding the answer. One array the length of the bottom row is enough, because dp[c] is overwritten only after its last use.',
  steps: ['dp = a copy of the last row.', 'For r from the second-last row up to 0, and c in 0 … r: dp[c] = triangle[r][c] + min(dp[c], dp[c + 1]).', 'Return dp[0].'],
  time: 'O(n²)',
  space: 'O(n)',
  concepts: ['dynamic-programming'],
  pitfalls: ['Greedily taking the smaller child at each step fails, because a small value now can lead to large values later.'],
  code: `def minimumTotal(triangle):
    dp = triangle[-1][:]
    for r in range(len(triangle) - 2, -1, -1):
        for c in range(r + 1):
            dp[c] = triangle[r][c] + min(dp[c], dp[c + 1])
    return dp[0]`,
  examples: [
    { label: 'Four rows', input: { triangle: [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]] } },
    { label: 'One cell', input: { triangle: [[-10]] } },
    { label: 'Greedy trap', input: { triangle: [[1], [2, 3], [9, 9, 1], [9, 9, 9, 1]] } },
  ],
  visualize(input) {
    const tri = input?.triangle
    if (!Array.isArray(tri) || tri.length < 1 || tri.length > 6 || !tri.every((row, r) => Array.isArray(row) && row.length === r + 1 && row.every((x: unknown) => typeof x === 'number')))
      throw new Error('"triangle" must have 1–6 rows, where row r has r + 1 numbers')
    const n = tri.length
    const { frames, push } = recorder()
    const dp: number[] = [...tri[n - 1]]
    const best: (number | null)[][] = tri.map((row: number[], r: number) => row.map((x) => (r === n - 1 ? x : null)).concat(Array(n - 1 - r).fill(null)))
    const snap = (note: string, line: number, cur?: [number, number]) => {
      const tones: Record<string, Tone> = {}
      if (cur) { tones[`${cur[0]},${cur[1]}`] = 'active'; tones[`${cur[0] + 1},${cur[1]}`] = 'compare'; tones[`${cur[0] + 1},${cur[1] + 1}`] = 'compare' }
      push({ note, line, grids: [{ label: 'triangle', cells: tri.map((row: number[]) => row.concat(Array(n - row.length).fill(null))), tones }, { label: 'best path sum from each cell', cells: best, tones }], aux: [{ kind: 'row', label: 'dp', values: [...dp], hot: cur?.[1] }] })
    }
    snap('From the bottom row, the best path from each cell is just its own value.', 2)
    for (let r = n - 2; r >= 0; r--)
      for (let c = 0; c <= r; c++) {
        dp[c] = tri[r][c] + Math.min(dp[c], dp[c + 1])
        best[r][c] = dp[c]
        snap(`${tri[r][c]} + min(${best[r + 1][c]}, ${best[r + 1][c + 1]}) = ${dp[c]}.`, 5, [r, c])
      }
    snap(`The apex holds the minimum total: ${dp[0]}.`, 6)
    frames[frames.length - 1].vars = { result: dp[0] }
    return frames
  },
}
