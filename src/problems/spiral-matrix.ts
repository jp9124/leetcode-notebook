import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { numGrid } from '../viz/graph'

export const spiralOrder: Problem = {
  id: 54,
  slug: 'spiral-matrix',
  title: 'Spiral Matrix',
  difficulty: 'Medium',
  category: 'Matrix',
  prompt: 'Return all elements of an m × n matrix in clockwise spiral order, starting at the top-left.',
  intuition: 'Keep four walls: top, bottom, left and right. Walk the top row and move the top wall down. Walk the right column and move the right wall in. Then the bottom row (backwards) and the left column (upwards). Repeat until the walls cross.',
  steps: [
    'Traverse top row left→right, then top += 1.',
    'Right column top→bottom, then right −= 1.',
    'If rows remain: bottom row right→left, then bottom −= 1.',
    'If columns remain: left column bottom→top, then left += 1.',
  ],
  time: 'O(m·n)',
  space: 'O(1) besides the output',
  concepts: ['two-pointers'],
  pitfalls: ['The two `if` checks stop a single remaining row or column from being read twice (try a 3 × 4 matrix).'],
  code: `def spiralOrder(matrix):
    res = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            res.append(matrix[top][c])
        top += 1
        for r in range(top, bottom + 1):
            res.append(matrix[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):
                res.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):
                res.append(matrix[r][left])
            left += 1
    return res`,
  examples: [
    { label: '3 × 4', input: { matrix: [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]] } },
    { label: '4 × 4', input: { matrix: [[1, 2, 3, 4], [12, 13, 14, 5], [11, 16, 15, 6], [10, 9, 8, 7]] } },
  ],
  visualize(input) {
    const m = numGrid(input, 'matrix')
    const { frames, push } = recorder()
    const res: number[] = []
    const seen: Record<string, Tone> = {}
    let top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1
    const take = (r: number, c: number, line: number, dir: string) => {
      res.push(m[r][c])
      seen[`${r},${c}`] = 'found'
      push({ note: `${dir}: take ${m[r][c]}.`, line, grids: [{ cells: m, tones: { ...seen, [`${r},${c}`]: 'active' } }], aux: [{ kind: 'list', label: 'res', items: res.map(String) }], vars: { top, bottom, left, right } })
    }
    const walls = (note: string, line: number) => push({ note, line, grids: [{ cells: m, tones: seen }], aux: [{ kind: 'list', label: 'res', items: res.map(String) }], vars: { top, bottom, left, right } })
    walls('Four walls enclose the part not yet visited.', 4)
    while (top <= bottom && left <= right) {
      for (let c = left; c <= right; c++) take(top, c, 7, 'Top row →')
      top++; walls(`top = ${top}.`, 8)
      for (let r = top; r <= bottom; r++) take(r, right, 10, 'Right column ↓')
      right--; walls(`right = ${right}.`, 11)
      if (top <= bottom) { for (let c = right; c >= left; c--) take(bottom, c, 14, 'Bottom row ←'); bottom--; walls(`bottom = ${bottom}.`, 15) }
      if (left <= right) { for (let r = bottom; r >= top; r--) take(r, left, 18, 'Left column ↑'); left++; walls(`left = ${left}.`, 19) }
    }
    walls('The walls crossed: every cell has been visited.', 20)
    frames[frames.length - 1].vars = { result: `[${res.join(', ')}]` }
    return frames
  },
}
