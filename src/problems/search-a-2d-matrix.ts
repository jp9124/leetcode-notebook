import type { GridState, Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { numGrid } from '../viz/graph'

export const searchMatrix: Problem = {
  id: 74,
  slug: 'search-a-2d-matrix',
  title: 'Search a 2D Matrix',
  difficulty: 'Medium',
  category: 'Binary Search',
  prompt: 'Each row of `matrix` is sorted, and each row\'s first value is greater than the previous row\'s last. Decide whether `target` is present, in O(log(m·n)).',
  intuition: 'Read row by row, the matrix is one long sorted list. So binary-search positions 0..m·n−1 and convert each position back to a cell: row = idx // cols, col = idx % cols.',
  steps: ['lo = 0, hi = R·C − 1.', 'mid → cell (mid // C, mid % C).', 'Standard binary search on that value.'],
  time: 'O(log(m·n))',
  space: 'O(1)',
  concepts: ['binary-search'],
  pitfalls: ['Divide by the number of columns (C), not rows.', 'Search a 2D Matrix II (where only rows and columns are sorted separately) needs the "staircase" walk from the top-right instead.'],
  code: `def searchMatrix(matrix, target):
    R, C = len(matrix), len(matrix[0])
    lo, hi = 0, R * C - 1           # treat it as one sorted list
    while lo <= hi:
        mid = (lo + hi) // 2
        v = matrix[mid // C][mid % C]
        if v == target:
            return True
        if v < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False`,
  examples: [{ label: 'Found', input: { matrix: [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target: 3 } }, { label: 'Missing', input: { matrix: [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target: 13 } }],
  visualize(input) {
    const m = numGrid(input, 'matrix', 5, 6)
    const target = Number(input.target)
    const R = m.length, C = m[0].length
    const flat = m.flat()
    if (flat.some((x, i) => i && x <= flat[i - 1])) throw new Error('matrix must be strictly increasing when read row by row')
    const { frames, push } = recorder()
    let lo = 0, hi = R * C - 1
    const g = (mid?: number, t: Tone = 'active'): GridState[] => {
      const tones: Record<string, Tone> = {}
      flat.forEach((_, k) => { if (k < lo || k > hi) tones[`${Math.floor(k / C)},${k % C}`] = 'muted' })
      if (mid !== undefined) tones[`${Math.floor(mid / C)},${mid % C}`] = t
      return [{ cells: m, tones, pointers: mid !== undefined ? { mid: [Math.floor(mid / C), mid % C] } : {} }]
    }
    push({ note: `Treat the ${R}×${C} grid as one sorted list of ${R * C} values.`, line: 3, grids: g(), vars: { lo, hi } })
    while (lo <= hi) {
      const mid = (lo + hi) >> 1
      const v = flat[mid]
      const pos = `(${Math.floor(mid / C)}, ${mid % C})`
      if (v === target) { push({ note: `Index ${mid} → cell ${pos} = ${v}. Found!`, line: 8, grids: g(mid, 'found'), vars: { result: 'True' } }); return frames }
      push({ note: `Index ${mid} → cell ${pos} = ${v} ${v < target ? '<' : '>'} ${target}.`, line: v < target ? 10 : 12, grids: g(mid, 'compare'), vars: { lo, hi, mid } })
      if (v < target) lo = mid + 1; else hi = mid - 1
    }
    push({ note: 'The range is empty: not found.', line: 13, grids: g(), vars: { result: 'False' } })
    return frames
  },
}
