import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { numGrid } from '../viz/graph'

export const rotate: Problem = {
  id: 48,
  slug: 'rotate-image',
  title: 'Rotate Image',
  difficulty: 'Medium',
  category: 'Matrix',
  prompt: 'Rotate an n × n matrix 90° clockwise, in place.',
  intuition: 'A 90° clockwise rotation equals two simple reflections. First transpose (flip across the main diagonal: rows become columns), then reverse each row (flip left↔right). Both are easy swaps that need no extra matrix.',
  steps: [
    'Transpose: swap matrix[i][j] with matrix[j][i] for every j > i.',
    'Reverse every row.',
  ],
  time: 'O(n²)',
  space: 'O(1)',
  concepts: ['two-pointers'],
  pitfalls: ['In the transpose, only swap above the diagonal (j > i). Swapping every pair twice puts the matrix back where it started.', 'Counter-clockwise: reverse each row first, then transpose (or transpose, then reverse the columns).'],
  code: `def rotate(matrix):
    n = len(matrix)
    for i in range(n):              # transpose
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:              # mirror left-right
        row.reverse()`,
  examples: [
    { label: '3 × 3', input: { matrix: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] } },
    { label: '4 × 4', input: { matrix: [[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]] } },
  ],
  visualize(input) {
    const m = numGrid(input, 'matrix', 5, 5).map((r) => [...r])
    const n = m.length
    if (m[0].length !== n) throw new Error('matrix must be square')
    const { frames, push } = recorder()
    const diag = Object.fromEntries(Array.from({ length: n }, (_, i) => [`${i},${i}`, 'muted' as Tone]))
    push({ note: 'Step 1: transpose, reflecting across the diagonal.', line: 3, grids: [{ cells: m, tones: diag }] })
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) {
        ;[m[i][j], m[j][i]] = [m[j][i], m[i][j]]
        push({ note: `Swap (${i},${j}) ↔ (${j},${i}).`, line: 5, grids: [{ cells: m, tones: { ...diag, [`${i},${j}`]: 'active', [`${j},${i}`]: 'active' } }] })
      }
    push({ note: 'Transposed. Step 2: reverse each row.', line: 6, grids: [{ cells: m }] })
    for (let r = 0; r < n; r++) {
      m[r].reverse()
      push({ note: `Reverse row ${r}.`, line: 7, grids: [{ cells: m, tones: Object.fromEntries(m[r].map((_, c) => [`${r},${c}`, 'found' as Tone])) }] })
    }
    push({ note: 'Rotated 90° clockwise.', line: 7, grids: [{ cells: m }], vars: { result: JSON.stringify(m) } })
    return frames
  },
}
