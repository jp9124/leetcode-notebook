import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { DIRS, numGrid } from '../viz/graph'

export const pacificAtlantic: Problem = {
  id: 417,
  slug: 'pacific-atlantic-water-flow',
  title: 'Pacific Atlantic Water Flow',
  difficulty: 'Medium',
  category: 'Graph',
  prompt: 'An island\'s `heights` grid touches the Pacific on its top and left edges and the Atlantic on its bottom and right edges. Water flows to a neighbour of equal or lower height. Return every cell from which water can reach both oceans.',
  intuition: 'Checking every cell separately is slow. Flip it around: start from each ocean and flow uphill. A cell is reachable "backwards" if it is at least as high as the cell you came from. DFS from every Pacific-edge cell marks everything that drains to the Pacific; do the same for the Atlantic. The answer is the overlap.',
  steps: [
    'Two visited sets: `pac` and `atl`.',
    'DFS inward from every border cell. Only step to a neighbour whose height is ≥ the current cell\'s.',
    'Return the cells that are in both sets.',
  ],
  time: 'O(R·C): each cell is visited at most once per ocean',
  space: 'O(R·C)',
  concepts: ['grid-dfs', 'hash-set', 'dfs-recursion'],
  pitfalls: ['Flowing backwards means going to higher or equal cells. Getting this comparison backwards is the usual bug.'],
  code: `def pacificAtlantic(heights):
    R, C = len(heights), len(heights[0])
    pac, atl = set(), set()
    def dfs(r, c, seen, prev):
        if (r, c) in seen or not (0 <= r < R and 0 <= c < C):
            return
        if heights[r][c] < prev:
            return
        seen.add((r, c))
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            dfs(r + dr, c + dc, seen, heights[r][c])
    for r in range(R):
        dfs(r, 0, pac, 0)
        dfs(r, C - 1, atl, 0)
    for c in range(C):
        dfs(0, c, pac, 0)
        dfs(R - 1, c, atl, 0)
    return [[r, c] for r in range(R) for c in range(C)
            if (r, c) in pac and (r, c) in atl]`,
  examples: [
    { label: 'Classic', input: { heights: [[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]] } },
    { label: 'Small', input: { heights: [[3, 3, 3], [3, 1, 3], [0, 2, 4]] } },
  ],
  visualize(input) {
    const h = numGrid(input, 'heights', 5, 6)
    const R = h.length, C = h[0].length
    const { frames, push } = recorder()
    const pac = new Set<string>(), atl = new Set<string>()
    const tones = (s: Set<string>, t: Tone, cur?: string) => ({ ...Object.fromEntries([...s].map((k) => [k, t])), ...(cur ? { [cur]: 'active' as Tone } : {}) })
    const snap = (note: string, line: number, cur?: string, which?: 'pac' | 'atl') =>
      push({
        note, line,
        grids: [
          { label: 'reaches Pacific (top / left)', cells: h, tones: tones(pac, 'compare', which === 'pac' ? cur : undefined) },
          { label: 'reaches Atlantic (bottom / right)', cells: h, tones: tones(atl, 'found', which === 'atl' ? cur : undefined) },
        ],
        vars: { pac: pac.size, atl: atl.size },
      })
    snap('Flow uphill from each ocean\'s edge.', 3)
    const dfs = (r: number, c: number, seen: Set<string>, prev: number, which: 'pac' | 'atl') => {
      const k = `${r},${c}`
      if (seen.has(k) || r < 0 || r >= R || c < 0 || c >= C || h[r][c] < prev) return
      seen.add(k)
      snap(`${which === 'pac' ? 'Pacific' : 'Atlantic'}: (${r},${c}) height ${h[r][c]} ≥ ${prev}, so water here drains to this ocean.`, 9, k, which)
      for (const [dr, dc] of DIRS) dfs(r + dr, c + dc, seen, h[r][c], which)
    }
    for (let r = 0; r < R; r++) { dfs(r, 0, pac, 0, 'pac'); dfs(r, C - 1, atl, 0, 'atl') }
    for (let c = 0; c < C; c++) { dfs(0, c, pac, 0, 'pac'); dfs(R - 1, c, atl, 0, 'atl') }
    const both = [...pac].filter((k) => atl.has(k))
    push({ note: `${both.length} cells drain to both oceans.`, line: 18, grids: [{ label: 'both oceans', cells: h, tones: Object.fromEntries(both.map((k) => [k, 'found' as Tone])) }], vars: { result: both.length } })
    return frames
  },
}
