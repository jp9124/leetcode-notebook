import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { charGrid, DIRS } from '../viz/graph'

export const numIslands: Problem = {
  id: 200,
  slug: 'number-of-islands',
  title: 'Number of Islands',
  difficulty: 'Medium',
  category: 'Graph',
  prompt: 'Given a grid of "1" (land) and "0" (water), count the islands. An island is land connected horizontally or vertically.',
  intuition: 'Scan the grid. The first time you step on land, you have found a new island, so count it and "sink" the whole thing with a DFS flood fill (turn every connected "1" into "0"). Sunk land can never be counted again, so each island is counted exactly once.',
  steps: [
    'Loop over every cell.',
    'On a "1": count += 1, then sink(r, c).',
    'sink: stop if out of bounds or not land. Otherwise set the cell to "0" and sink all 4 neighbours.',
  ],
  time: 'O(R·C)',
  space: 'O(R·C) recursion in the worst case (a grid that is all land)',
  concepts: ['grid-dfs', 'dfs-recursion', 'graph'],
  pitfalls: ['Diagonal cells are not connected. Use only 4 directions.', 'If you can\'t modify the input, keep a visited set instead.'],
  code: `def numIslands(grid):
    R, C = len(grid), len(grid[0])
    def sink(r, c):
        if not (0 <= r < R and 0 <= c < C) or grid[r][c] != '1':
            return
        grid[r][c] = '0'
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            sink(r + dr, c + dc)
    count = 0
    for r in range(R):
        for c in range(C):
            if grid[r][c] == '1':
                count += 1
                sink(r, c)
    return count`,
  examples: [
    { label: 'Three islands', input: { grid: ['11000', '11000', '00100', '00011'] } },
    { label: 'Snake', input: { grid: ['11101', '00101', '11101', '00001'] } },
  ],
  visualize(input) {
    const g = charGrid(input, 'grid')
    if (g.flat().some((x) => x !== '0' && x !== '1')) throw new Error('grid may only contain "0" and "1"')
    const R = g.length, C = g[0].length
    const { frames, push } = recorder()
    const labels = g.map((row) => row.map((x) => x as string | number))
    const tones: Record<string, Tone> = {}
    g.forEach((row, r) => row.forEach((x, c) => { if (x === '0') tones[`${r},${c}`] = 'muted' }))
    let count = 0
    const snap = (note: string, line: number, cur?: [number, number]) =>
      push({ note, line, grids: [{ label: 'grid (sunk cells show their island number)', cells: labels, tones: { ...tones, ...(cur ? { [`${cur[0]},${cur[1]}`]: 'active' as Tone } : {}) }, pointers: cur ? { 'r,c': cur } : {} }], vars: { count } })
    snap('Scan for land.', 9)
    const sink = (r: number, c: number) => {
      if (r < 0 || r >= R || c < 0 || c >= C || g[r][c] !== '1') return
      g[r][c] = '0'
      labels[r][c] = `#${count}`
      tones[`${r},${c}`] = 'found'
      snap(`Sink (${r},${c}): it belongs to island #${count}.`, 6, [r, c])
      for (const [dr, dc] of DIRS) sink(r + dr, c + dc)
    }
    for (let r = 0; r < R; r++)
      for (let c = 0; c < C; c++)
        if (g[r][c] === '1') {
          count++
          snap(`Unvisited land at (${r},${c}): a new island! count = ${count}.`, 13, [r, c])
          sink(r, c)
        }
    snap(`Scan complete: ${count} island${count === 1 ? '' : 's'}.`, 15)
    frames[frames.length - 1].vars = { result: count }
    return frames
  },
}
