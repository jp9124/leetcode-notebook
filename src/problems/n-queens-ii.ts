import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'

export const totalNQueens: Problem = {
  id: 52,
  slug: 'n-queens-ii',
  title: 'N-Queens II',
  difficulty: 'Hard',
  category: 'Backtracking',
  prompt: 'Return the number of ways to place n queens on an n × n board so that no two attack each other.',
  intuition: 'Each row holds exactly one queen, so place them row by row. A square (r, c) is attacked when its column, its diagonal (r − c) or its anti-diagonal (r + c) is already taken. Keep those three in sets for O(1) checks. Place a queen, recurse to the next row, then remove it. Reaching row n means one complete arrangement.',
  steps: ['bt(r): if r == n, return 1.', 'For each column c: skip it if c, r − c or r + c is already used.', 'Otherwise mark all three, add bt(r + 1) to the count, then unmark them.', 'Return bt(0).'],
  time: 'O(n!)',
  space: 'O(n)',
  concepts: ['backtracking', 'hash-set'],
  pitfalls: ['Every square on one diagonal shares r − c, and every square on one anti-diagonal shares r + c. You don\'t need a 2D attacked-grid.'],
  code: `def totalNQueens(n):
    cols, diag, anti = set(), set(), set()
    def bt(r):
        if r == n:
            return 1
        count = 0
        for c in range(n):
            if c in cols or r - c in diag or r + c in anti:
                continue
            cols.add(c); diag.add(r - c); anti.add(r + c)
            count += bt(r + 1)
            cols.remove(c); diag.remove(r - c); anti.remove(r + c)
        return count
    return bt(0)`,
  examples: [{ label: 'n = 4', input: { n: 4 } }, { label: 'n = 5', input: { n: 5 } }, { label: 'n = 1', input: { n: 1 } }],
  visualize(input) {
    const n = integer(input, 'n', 1, 6)
    const { frames, push } = recorder()
    const queens: number[] = []
    let total = 0
    const snap = (note: string, line: number, good = false) => {
      const cells: (string | null)[][] = Array.from({ length: n }, () => Array<string | null>(n).fill(null))
      const tones: Record<string, Tone> = {}
      queens.forEach((c, r) => {
        cells[r][c] = '♛'
        for (let rr = 0; rr < n; rr++) for (let cc = 0; cc < n; cc++)
          if (rr > r && (cc === c || rr - cc === r - c || rr + cc === r + c) && !tones[`${rr},${cc}`]) tones[`${rr},${cc}`] = 'muted'
      })
      queens.forEach((c, r) => (tones[`${r},${c}`] = good ? 'found' : r === queens.length - 1 ? 'active' : 'compare'))
      push({ note, line, grids: [{ label: 'board (grey = attacked)', cells, tones }], vars: { solutions: total } })
    }
    const ok = (r: number, c: number) => queens.every((qc, qr) => qc !== c && qr - qc !== r - c && qr + qc !== r + c)
    const bt = (r: number): number => {
      if (r === n) { total++; snap(`All ${n} queens placed: solution #${total}.`, 5, true); return 1 }
      let count = 0
      for (let c = 0; c < n; c++) {
        if (!ok(r, c)) continue
        queens.push(c)
        snap(`Row ${r}: column ${c} is safe. Place a queen.`, 10)
        count += bt(r + 1)
        queens.pop()
      }
      return count
    }
    snap('Place one queen per row, top to bottom.', 2)
    const result = bt(0)
    snap(`${result} arrangement${result === 1 ? '' : 's'}.`, 14)
    frames[frames.length - 1].vars = { result }
    return frames
  },
}
