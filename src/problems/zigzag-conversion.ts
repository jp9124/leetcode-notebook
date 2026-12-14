import type { Problem } from '../types'
import { integer, recorder, text } from '../viz/helpers'

export const zigzagConvert: Problem = {
  id: 6,
  slug: 'zigzag-conversion',
  title: 'Zigzag Conversion',
  difficulty: 'Medium',
  category: 'Array / String',
  prompt: 'Write `s` in a zigzag pattern across `numRows` rows (down, then diagonally up, and repeat), then read it row by row.',
  intuition: 'You don\'t need the 2-D picture, only which row each character lands in. The row index goes 0, 1, …, numRows − 1, then back up to 0, bouncing between the top and bottom rows. Append each character to its row\'s string and reverse direction at either edge. The answer is the rows joined top to bottom.',
  steps: ['If numRows == 1, return s.', 'rows = [""] × numRows, r = 0, step = +1.', 'For each character: append it to rows[r], flip step at the top or bottom row, and move r.', 'Join the rows.'],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['enumerate'],
  pitfalls: ['numRows = 1 never bounces, and without the early return r would run off the end.'],
  code: `def convert(s, numRows):
    if numRows == 1:
        return s
    rows = [''] * numRows
    r, step = 0, 1
    for ch in s:
        rows[r] += ch
        if r == 0:
            step = 1                   # bounce off the top
        elif r == numRows - 1:
            step = -1                  # bounce off the bottom
        r += step
    return ''.join(rows)`,
  examples: [
    { label: '3 rows', input: { s: 'PAYPALISHIRING', numRows: 3 } },
    { label: '4 rows', input: { s: 'PAYPALISHIRING', numRows: 4 } },
    { label: '1 row', input: { s: 'AB', numRows: 1 } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 20), R = integer(input, 'numRows', 1, 6)
    const { frames, push } = recorder()
    if (R === 1) { push({ note: 'With one row there is no zigzag. Return s unchanged.', line: 3, vars: { result: s } }); return frames }
    const pos: [number, number][] = []
    let r = 0, step = 1, col = 0
    for (let i = 0; i < s.length; i++) { pos.push([r, col]); if (r === 0) step = 1; else if (r === R - 1) step = -1; r += step; if (step === -1) col++ }
    const C = Math.max(...pos.map((p) => p[1])) + 1
    const rows: string[] = new Array(R).fill('')
    for (let i = 0; i < s.length; i++) {
      const [pr, pc] = pos[i]
      rows[pr] += s[i]
      const cells: string[][] = Array.from({ length: R }, () => new Array(C).fill(''))
      for (let j = 0; j <= i; j++) cells[pos[j][0]][pos[j][1]] = s[j]
      const turn = pr === 0 ? ' At the top row, so head down.' : pr === R - 1 ? ' At the bottom row, so head up.' : ''
      push({ note: `'${s[i]}' goes in row ${pr}.${turn}`, line: pr === 0 ? 9 : pr === R - 1 ? 11 : 7, grids: [{ cells, tones: { [`${pr},${pc}`]: 'active' } }], aux: [{ kind: 'list', label: 'rows', items: rows.map((x, k) => `${k}: ${x}`), hot: [pr] }] })
    }
    const out = rows.join('')
    push({ note: `Read the rows top to bottom: ${out}.`, line: 13, aux: [{ kind: 'list', label: 'rows', items: rows.map((x, k) => `${k}: ${x}`) }], vars: { result: out } })
    return frames
  },
}
