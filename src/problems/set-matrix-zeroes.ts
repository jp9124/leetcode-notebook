import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { numGrid } from '../viz/graph'

export const setZeroes: Problem = {
  id: 73,
  slug: 'set-matrix-zeroes',
  title: 'Set Matrix Zeroes',
  difficulty: 'Medium',
  category: 'Matrix',
  prompt: 'If an element of an m × n matrix is 0, set its entire row and column to 0, in place.',
  intuition: 'Zeroing as you scan is the trap: the new zeros spread and wipe out the whole matrix. Separate the two phases. First record which rows and columns contain an original zero. Then zero every cell whose row or column was recorded.',
  steps: [
    'Pass 1: for every 0, remember its row and its column.',
    'Pass 2: set matrix[r][c] = 0 whenever r or c was remembered.',
  ],
  time: 'O(m·n)',
  space: 'O(m + n) for the two sets',
  concepts: ['hash-set'],
  pitfalls: [
    'Follow-up, O(1) space: use the first row and first column of the matrix itself as the markers, with one extra flag for whether the first row needs zeroing too.',
  ],
  code: `def setZeroes(matrix):
    R, C = len(matrix), len(matrix[0])
    rows, cols = set(), set()
    for r in range(R):
        for c in range(C):
            if matrix[r][c] == 0:
                rows.add(r)
                cols.add(c)
    for r in range(R):
        for c in range(C):
            if r in rows or c in cols:
                matrix[r][c] = 0`,
  examples: [
    { label: 'One zero', input: { matrix: [[1, 1, 1], [1, 0, 1], [1, 1, 1]] } },
    { label: 'Two zeros', input: { matrix: [[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]] } },
  ],
  visualize(input) {
    const m = numGrid(input, 'matrix').map((r) => [...r])
    const R = m.length, C = m[0].length
    const { frames, push } = recorder()
    const rows = new Set<number>(), cols = new Set<number>()
    const snap = (note: string, line: number, tones: Record<string, Tone> = {}) =>
      push({ note, line, grids: [{ cells: m, tones, rowHead: m.map((_, r) => (rows.has(r) ? '✱' : '')), colHead: m[0].map((_, c) => (cols.has(c) ? '✱' : '')) }], aux: [{ kind: 'set', label: 'rows', items: [...rows] }, { kind: 'set', label: 'cols', items: [...cols] }] })
    snap('Pass 1: find the original zeros (✱ marks recorded rows and columns).', 3)
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (m[r][c] === 0) { rows.add(r); cols.add(c); snap(`Zero at (${r},${c}): record row ${r} and column ${c}.`, 8, { [`${r},${c}`]: 'bad' }) }
    snap('Pass 2: zero every cell in a recorded row or column.', 9)
    for (let r = 0; r < R; r++) {
      const t: Record<string, Tone> = {}
      for (let c = 0; c < C; c++) if (rows.has(r) || cols.has(c)) { m[r][c] = 0; t[`${r},${c}`] = 'found' }
      if (Object.keys(t).length) snap(`Row ${r}: zero the marked cells.`, 12, t)
    }
    snap('Done.', 12)
    frames[frames.length - 1].vars = { result: JSON.stringify(m) }
    return frames
  },
}
