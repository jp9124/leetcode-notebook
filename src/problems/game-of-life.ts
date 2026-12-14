import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { numGrid } from '../viz/graph'

export const gameOfLife: Problem = {
  id: 289,
  slug: 'game-of-life',
  title: 'Game of Life',
  difficulty: 'Medium',
  category: 'Matrix',
  prompt: 'Advance Conway\'s Game of Life by one step, in place. A live cell with 2 or 3 live neighbours survives, a dead cell with exactly 3 becomes alive, and every other cell is dead in the next step.',
  intuition: 'Every cell has to be updated from the old board, so you can\'t simply overwrite cells as you go. Each cell only needs 1 bit, though, so store two states per cell: bit 0 is the current state and bit 1 is the next state. Neighbour counts read bit 0, which is never changed during the first pass. A second pass shifts each cell right by one, making the next state the current one.',
  steps: ['For each cell, count live neighbours using `& 1`.', 'If the cell lives next step, set bit 1 (`|= 2`).', 'Second pass: `>>= 1` on every cell.'],
  time: 'O(R × C)',
  space: 'O(1) extra',
  concepts: ['bit-manipulation', 'grid-dfs'],
  pitfalls: ['Reading the full cell value instead of `& 1` mixes in next-state bits that have already been written.', 'A copy of the board is the simple O(R × C) space alternative.'],
  code: `def gameOfLife(board):
    R, C = len(board), len(board[0])
    for r in range(R):
        for c in range(C):
            live = 0
            for dr in (-1, 0, 1):
                for dc in (-1, 0, 1):
                    if (dr or dc) and 0 <= r + dr < R and 0 <= c + dc < C:
                        live += board[r + dr][c + dc] & 1   # bit 0 = current state
            if board[r][c] & 1 and live in (2, 3) or not board[r][c] & 1 and live == 3:
                board[r][c] |= 2               # bit 1 = next state
    for r in range(R):
        for c in range(C):
            board[r][c] >>= 1`,
  examples: [
    { label: 'Glider', input: { board: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]] } },
    { label: 'Block', input: { board: [[1, 1], [1, 0]] } },
  ],
  visualize(input) {
    const board = numGrid(input, 'board', 5, 5).map((r) => [...r])
    if (board.some((r) => r.some((x) => x !== 0 && x !== 1))) throw new Error('cells must be 0 or 1')
    const R = board.length, C = board[0].length
    const { frames, push } = recorder()
    const cells = () => board.map((row) => row.map((x) => ({ 0: '·', 1: '1→0', 2: '0→1', 3: '1' } as Record<number, string>)[x]))
    push({ note: 'Bit 0 holds the current state and bit 1 the next. 1→0 means the cell dies, 0→1 means it is born.', line: 2, grids: [{ cells: cells() }] })
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      let live = 0
      const tones: Record<string, Tone> = {}
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if ((dr || dc) && r + dr >= 0 && r + dr < R && c + dc >= 0 && c + dc < C) { live += board[r + dr][c + dc] & 1; tones[`${r + dr},${c + dc}`] = 'compare' }
      const alive = board[r][c] & 1
      const next = alive ? live === 2 || live === 3 : live === 3
      if (next) board[r][c] |= 2
      tones[`${r},${c}`] = next ? 'found' : 'bad'
      push({ note: `(${r}, ${c}) is ${alive ? 'alive' : 'dead'} with ${live} live neighbour${live === 1 ? '' : 's'}, so it ${next ? (alive ? 'survives' : 'is born') : alive ? 'dies' : 'stays dead'}.`, line: next ? 11 : 10, grids: [{ cells: cells(), tones }], vars: { live } })
    }
    for (const row of board) for (let c = 0; c < C; c++) row[c] >>= 1
    push({ note: 'Shift every cell right by one: the next state becomes the current state.', line: 14, grids: [{ cells: board.map((row) => row.map(String)), tones: Object.fromEntries(board.flatMap((row, r) => row.map((x, c) => [`${r},${c}`, x ? 'found' : 'muted']))) }], vars: { result: JSON.stringify(board) } })
    return frames
  },
}
