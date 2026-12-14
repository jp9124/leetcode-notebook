import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { numGrid } from '../viz/graph'

export const uniquePathsWithObstacles: Problem = {
  id: 63,
  slug: 'unique-paths-ii',
  title: 'Unique Paths II',
  difficulty: 'Medium',
  category: 'Multidimensional DP',
  prompt: 'A robot moves only right or down from the top-left to the bottom-right of a grid. Cells marked 1 are obstacles. Count the distinct paths.',
  intuition: 'The recurrence is the same as Unique Paths, paths(r, c) = from above + from the left, except that an obstacle cell has 0 paths. Keep one row of counts. Before you update dp[c] it still holds the value from the row above, so dp[c] += dp[c − 1] adds "from the left" to "from above" in place.',
  steps: ['dp = [0] * C with dp[0] = 1 (one way to stand on the start).', 'For each row and each column c: if it\'s an obstacle, dp[c] = 0.', 'Otherwise, if c > 0: dp[c] += dp[c − 1].', 'Return dp[C − 1].'],
  time: 'O(R·C)',
  space: 'O(C)',
  concepts: ['dynamic-programming'],
  pitfalls: ['An obstacle on the start or the end makes the answer 0. The recurrence handles both automatically.', 'Don\'t fill the first row or column with 1s blindly. Everything past an obstacle on the edge is unreachable.'],
  code: `def uniquePathsWithObstacles(obstacleGrid):
    C = len(obstacleGrid[0])
    dp = [0] * C
    dp[0] = 1
    for row in obstacleGrid:
        for c in range(C):
            if row[c] == 1:
                dp[c] = 0                   # blocked: no paths through here
            elif c > 0:
                dp[c] += dp[c - 1]          # from above (old dp[c]) + from the left
    return dp[-1]`,
  examples: [
    { label: 'Centre rock', input: { obstacleGrid: [[0, 0, 0], [0, 1, 0], [0, 0, 0]] } },
    { label: 'Small', input: { obstacleGrid: [[0, 1], [0, 0]] } },
    { label: 'Walled off', input: { obstacleGrid: [[0, 0], [1, 1], [0, 0]] } },
  ],
  visualize(input) {
    const g = numGrid(input, 'obstacleGrid', 6, 7)
    if (g.flat().some((x) => x !== 0 && x !== 1)) throw new Error('obstacleGrid may only contain 0 and 1')
    const R = g.length, C = g[0].length
    const { frames, push } = recorder()
    const dp = Array<number>(C).fill(0)
    dp[0] = 1
    const seen: (number | string | null)[][] = g.map((row) => row.map((x) => (x === 1 ? '█' : null)))
    const snap = (note: string, line: number, cur?: [number, number]) => {
      const tones: Record<string, Tone> = {}
      g.forEach((row, r) => row.forEach((x, c) => { if (x === 1) tones[`${r},${c}`] = 'bad' }))
      if (cur) { tones[`${cur[0]},${cur[1]}`] = 'active'; if (cur[1] > 0 && g[cur[0]][cur[1]] !== 1) tones[`${cur[0]},${cur[1] - 1}`] = 'compare' }
      push({ note, line, grids: [{ label: 'paths to each cell (█ = obstacle)', cells: seen, tones }], aux: [{ kind: 'row', label: 'dp (one row)', values: [...dp], hot: cur?.[1] }] })
    }
    snap('One way to stand on the start cell.', 4)
    for (let r = 0; r < R; r++)
      for (let c = 0; c < C; c++) {
        if (g[r][c] === 1) { dp[c] = 0; snap(`(${r}, ${c}) is an obstacle: 0 paths through it.`, 8, [r, c]) }
        else if (c > 0) { const above = dp[c]; dp[c] += dp[c - 1]; seen[r][c] = dp[c]; snap(`From above (${above}) + from the left (${dp[c - 1]}) = ${dp[c]}.`, 10, [r, c]) }
        else { seen[r][c] = dp[c]; snap(`Column 0 can only be reached from above: ${dp[c]}.`, 9, [r, c]) }
      }
    snap(`${dp[C - 1]} path${dp[C - 1] === 1 ? '' : 's'} reach the bottom-right.`, 11)
    frames[frames.length - 1].vars = { result: dp[C - 1] }
    return frames
  },
}
