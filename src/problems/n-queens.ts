import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'

export const solveNQueens: Problem = {
  id: 51,
  slug: 'n-queens',
  title: 'N-Queens',
  difficulty: 'Hard',
  category: 'Backtracking',
  prompt: 'Place `n` queens on an n × n board so that no two attack each other (same row, column or diagonal). Return every distinct solution.',
  intuition: 'Exactly one queen goes in each row, so place them row by row. A square is safe if its column, its "\\" diagonal (r − c is constant along it) and its "/" diagonal (r + c is constant) are all free. Three sets make that check O(1). Place a queen, recurse into the next row, then remove it and try the next column.',
  steps: ['bt(r): if r == n, record the board.', 'For each column c: skip it if c, r − c or r + c is taken.', 'Place: add to the three sets, recurse into r + 1, then remove.'],
  time: 'O(n!)',
  space: 'O(n²) for the board',
  concepts: ['backtracking', 'hash-set'],
  pitfalls: ['Clean up all three sets and the board on the way back.'],
  code: `def solveNQueens(n):
    res, board = [], [['.'] * n for _ in range(n)]
    cols, diag, anti = set(), set(), set()
    def bt(r):
        if r == n:
            res.append([''.join(row) for row in board])
            return
        for c in range(n):
            if c in cols or r - c in diag or r + c in anti:
                continue                     # attacked
            cols.add(c); diag.add(r - c); anti.add(r + c)
            board[r][c] = 'Q'
            bt(r + 1)
            board[r][c] = '.'
            cols.remove(c); diag.remove(r - c); anti.remove(r + c)
    bt(0)
    return res`,
  examples: [{ label: 'n = 4', input: { n: 4 } }, { label: 'n = 5', input: { n: 5 } }],
  visualize(input) {
    const n = integer(input, 'n', 1, 5)
    const { frames, push } = recorder()
    const board: (string | null)[][] = Array.from({ length: n }, () => Array(n).fill(null))
    const cols = new Set<number>(), diag = new Set<number>(), anti = new Set<number>()
    let sols = 0
    const snap = (note: string, line: number, cur?: [number, number], tone: Tone = 'active') => {
      const tones: Record<string, Tone> = {}
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (cols.has(c) || diag.has(r - c) || anti.has(r + c)) tones[`${r},${c}`] = 'muted'
      board.forEach((row, r) => row.forEach((q, c) => { if (q) tones[`${r},${c}`] = 'found' }))
      if (cur) tones[`${cur[0]},${cur[1]}`] = tone
      push({ note, line, grids: [{ label: 'board (grey = attacked)', cells: board }], vars: { solutions: sols } })
      frames[frames.length - 1].grids![0].tones = tones
    }
    const bt = (r: number) => {
      if (r === n) { sols++; snap(`All ${n} queens are placed: solution #${sols}!`, 6); return }
      let placed = false
      for (let c = 0; c < n; c++) {
        if (cols.has(c) || diag.has(r - c) || anti.has(r + c)) continue
        placed = true
        cols.add(c); diag.add(r - c); anti.add(r + c); board[r][c] = 'Q'
        snap(`Row ${r}: (${r},${c}) is safe. Place a queen.`, 12, [r, c])
        bt(r + 1)
        board[r][c] = null; cols.delete(c); diag.delete(r - c); anti.delete(r + c)
      }
      if (!placed) snap(`Row ${r}: every square is attacked. Backtrack.`, 10)
    }
    snap('Place one queen per row.', 16)
    bt(0)
    snap(`${sols} solution${sols === 1 ? '' : 's'}.`, 17)
    frames[frames.length - 1].vars = { result: sols }
    return frames
  },
}
