import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { charGrid } from '../viz/graph'

export const isValidSudoku: Problem = {
  id: 36,
  slug: 'valid-sudoku',
  title: 'Valid Sudoku',
  difficulty: 'Medium',
  category: 'Arrays & Hashing',
  prompt: 'Determine whether a partially filled 9 × 9 Sudoku `board` is valid: no digit repeats within any row, column or 3 × 3 box. Empty cells are ".". It doesn\'t have to be solvable.',
  intuition: 'Keep 27 sets: one for each row, column and box. Scan every filled cell once. If its digit is already in its row\'s, column\'s or box\'s set, that is a repeat. The only trick is the box index: (r // 3) * 3 + c // 3 numbers the boxes 0–8.',
  steps: [
    'Make 9 sets each for rows, columns and boxes.',
    'For each digit at (r, c), compute its box: b = (r // 3) * 3 + c // 3.',
    'If the digit is already in rows[r], cols[c] or boxes[b], the board is invalid. Otherwise add it to all three.',
  ],
  time: 'O(81) = O(1)',
  space: 'O(81) = O(1)',
  concepts: ['hash-set'],
  pitfalls: ['Valid doesn\'t mean solvable. Only check for repeats.'],
  code: `def isValidSudoku(board):
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    for r in range(9):
        for c in range(9):
            v = board[r][c]
            if v == '.':
                continue
            b = (r // 3) * 3 + c // 3
            if v in rows[r] or v in cols[c] or v in boxes[b]:
                return False
            rows[r].add(v)
            cols[c].add(v)
            boxes[b].add(v)
    return True`,
  examples: [
    { label: 'Valid', input: { board: ['53..7....', '6..195...', '.98....6.', '8...6...3', '4..8.3..1', '7...2...6', '.6....28.', '...419..5', '....8..79'] } },
    { label: 'Box repeat', input: { board: ['83..7....', '6..195...', '.98....6.', '8...6...3', '4..8.3..1', '7...2...6', '.6....28.', '...419..5', '....8..79'] } },
  ],
  visualize(input) {
    const g = charGrid(input, 'board', 9, 9)
    if (g.length !== 9 || g[0].length !== 9 || g.flat().some((x) => !/^[1-9.]$/.test(x))) throw new Error('board must be 9 strings of 9 characters, each 1–9 or "."')
    const cells = g.map((row) => row.map((x) => (x === '.' ? null : x)))
    const rows = Array.from({ length: 9 }, () => new Set<string>())
    const cols = Array.from({ length: 9 }, () => new Set<string>())
    const boxes = Array.from({ length: 9 }, () => new Set<string>())
    const { frames, push } = recorder()
    const scope = (r: number, c: number) => {
      const t: Record<string, Tone> = {}
      const b0r = Math.floor(r / 3) * 3, b0c = Math.floor(c / 3) * 3
      for (let k = 0; k < 9; k++) { t[`${r},${k}`] = 'compare'; t[`${k},${c}`] = 'compare' }
      for (let y = b0r; y < b0r + 3; y++) for (let x = b0c; x < b0c + 3; x++) t[`${y},${x}`] = 'compare'
      return t
    }
    const snap = (note: string, line: number, tones: Record<string, Tone> = {}, vars?: Record<string, any>) => push({ note, line, grids: [{ cells, tones, rowHead: [0, 1, 2, 3, 4, 5, 6, 7, 8], colHead: [0, 1, 2, 3, 4, 5, 6, 7, 8] }], vars })
    snap('27 empty sets: one for each row, column and box.', 4)
    for (let r = 0; r < 9; r++)
      for (let c = 0; c < 9; c++) {
        const v = g[r][c]
        if (v === '.') continue
        const b = Math.floor(r / 3) * 3 + Math.floor(c / 3)
        const clash = rows[r].has(v) ? 'row' : cols[c].has(v) ? 'column' : boxes[b].has(v) ? 'box' : null
        if (clash) {
          const t = scope(r, c)
          for (const k of Object.keys(t)) { const [y, x] = k.split(',').map(Number); if (g[y][x] === v) t[k] = 'bad' }
          snap(`'${v}' at (${r},${c}) is already in its ${clash}. Invalid!`, 12, t, { r, c, box: b })
          frames[frames.length - 1].vars = { result: 'False' }
          return frames
        }
        rows[r].add(v); cols[c].add(v); boxes[b].add(v)
        snap(`'${v}' at (${r},${c}) is new to row ${r}, column ${c} and box ${b}. Record it.`, 15, { ...scope(r, c), [`${r},${c}`]: 'active' }, { r, c, box: b })
      }
    snap('Every digit is unique within its row, column and box.', 16)
    frames[frames.length - 1].vars = { result: 'True' }
    return frames
  },
}
