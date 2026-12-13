import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { charGrid, DIRS } from '../viz/graph'

export const solveRegions: Problem = {
  id: 130,
  slug: 'surrounded-regions',
  title: 'Surrounded Regions',
  difficulty: 'Medium',
  category: 'Graphs',
  prompt: 'Capture every region of "O" that is completely surrounded by "X" by flipping it to "X". A region touching the border can\'t be captured.',
  intuition: 'Turn the question around: which O\'s survive? Exactly those connected to the border. Flood-fill from every border O and mark what you reach as safe ("S"). Then do one sweep: safe cells go back to O and everything else becomes X.',
  steps: ['DFS from every border cell that is an O, marking connected O\'s as "S".', 'Sweep: S → O (safe); any O left → X (captured).'],
  time: 'O(R·C)',
  space: 'O(R·C) recursion in the worst case',
  concepts: ['grid-dfs', 'dfs-recursion'],
  pitfalls: ['Finding enclosed regions directly is messy. Marking from the border is the trick.'],
  code: `def solve(board):
    R, C = len(board), len(board[0])
    def mark(r, c):                    # O's connected to the border are safe
        if not (0 <= r < R and 0 <= c < C) or board[r][c] != 'O':
            return
        board[r][c] = 'S'
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            mark(r + dr, c + dc)
    for r in range(R):
        for c in range(C):
            if r in (0, R - 1) or c in (0, C - 1):
                mark(r, c)
    for r in range(R):
        for c in range(C):
            board[r][c] = 'O' if board[r][c] == 'S' else 'X'`,
  examples: [{ label: 'Classic', input: { board: ['XXXX', 'XOOX', 'XXOX', 'XOXX'] } }, { label: 'Escape route', input: { board: ['XXXXX', 'XOOXX', 'XOXOX', 'XXXOX', 'XXXOX'] } }],
  visualize(input) {
    const b = charGrid(input, 'board')
    if (b.flat().some((x) => x !== 'X' && x !== 'O')) throw new Error('board may only contain X and O')
    const R = b.length, C = b[0].length
    const { frames, push } = recorder()
    const tones = (): Record<string, Tone> => Object.fromEntries(b.flatMap((row, r) => row.map((x, c) => [`${r},${c}`, x === 'S' ? 'found' : x === 'X' ? 'muted' : 'compare'] as [string, Tone])))
    const snap = (note: string, line: number, at?: [number, number]) => push({ note, line, grids: [{ label: 'S = safe (connected to the border)', cells: b, tones: { ...tones(), ...(at ? { [`${at[0]},${at[1]}`]: 'active' as Tone } : {}) } }] })
    snap('Mark every O reachable from the border.', 9)
    const mark = (r: number, c: number) => {
      if (r < 0 || r >= R || c < 0 || c >= C || b[r][c] !== 'O') return
      b[r][c] = 'S'
      snap(`(${r},${c}) connects to the border: safe.`, 6, [r, c])
      for (const [dr, dc] of DIRS) mark(r + dr, c + dc)
    }
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (r === 0 || r === R - 1 || c === 0 || c === C - 1) mark(r, c)
    snap('Any O that is still unmarked is surrounded.', 13)
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) b[r][c] = b[r][c] === 'S' ? 'O' : 'X'
    snap('Sweep: safe cells go back to O and everything else becomes X.', 15)
    frames[frames.length - 1].vars = { result: JSON.stringify(b.map((r) => r.join(''))) }
    return frames
  },
}
