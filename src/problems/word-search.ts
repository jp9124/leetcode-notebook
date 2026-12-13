import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'
import { charGrid, DIRS } from '../viz/graph'
import { callStack } from '../viz/tree'

export const exist: Problem = {
  id: 79,
  slug: 'word-search',
  title: 'Word Search',
  difficulty: 'Medium',
  category: 'Matrix',
  prompt: 'Given a grid of letters `board` and a `word`, return `true` if the word can be traced through horizontally or vertically adjacent cells, using each cell at most once.',
  intuition: 'Try every cell as a starting point, then grow the path one letter at a time in the four directions. Mark each cell you step on (so it can\'t be reused in this path) and unmark it when you back out. That is backtracking: choose, explore, un-choose.',
  steps: [
    'dfs(r, c, i) asks: "Can word[i:] be traced starting at (r, c)?"',
    'Fail if out of bounds or board[r][c] ≠ word[i]. Succeed once i reaches the end of the word.',
    'Mark the cell with "#", try all 4 neighbours for i + 1, then restore the letter.',
  ],
  time: 'O(R·C·3^L): each step has at most 3 new directions',
  space: 'O(L) recursion depth',
  concepts: ['backtracking', 'grid-dfs', 'dfs-recursion'],
  pitfalls: ['Forgetting to restore the cell breaks every later search that needs it.', 'Pruning trick: if the board doesn\'t contain enough of some letter, return False immediately.'],
  code: `def exist(board, word):
    R, C = len(board), len(board[0])
    def dfs(r, c, i):
        if i == len(word):
            return True
        if not (0 <= r < R and 0 <= c < C) or board[r][c] != word[i]:
            return False
        ch, board[r][c] = board[r][c], '#'     # mark as used
        found = any(dfs(r + dr, c + dc, i + 1)
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        board[r][c] = ch                        # un-choose
        return found
    return any(dfs(r, c, 0) for r in range(R) for c in range(C))`,
  examples: [
    { label: 'ABCCED', input: { board: ['ABCE', 'SFCS', 'ADEE'], word: 'ABCCED' } },
    { label: 'Backtrack', input: { board: ['CAA', 'AAA', 'BCD'], word: 'AAB' } },
    { label: 'Reuse not allowed', input: { board: ['ABCE', 'SFCS', 'ADEE'], word: 'ABCB' } },
  ],
  visualize(input) {
    const b = charGrid(input, 'board', 5, 6)
    const word = text(input, 'word', 1, 10)
    const R = b.length, C = b[0].length
    const { frames, push } = recorder()
    const calls: string[] = []
    const path: [number, number][] = []
    const snap = (note: string, line: number, extra: Record<string, Tone> = {}, hot?: 'push' | 'pop') => {
      const tones: Record<string, Tone> = {}
      path.forEach(([r, c], k) => (tones[`${r},${c}`] = k === path.length - 1 ? 'active' : 'compare'))
      push({ note, line, grids: [{ cells: b, tones: { ...tones, ...extra } }], array: { label: 'word', values: word.split(''), tones: Object.fromEntries(path.map((_, k) => [k, 'found' as Tone])) }, aux: [callStack(calls, hot)] })
    }
    const dfs = (r: number, c: number, i: number): boolean => {
      if (i === word.length) return true
      if (r < 0 || r >= R || c < 0 || c >= C || b[r][c] !== word[i]) return false
      calls.push(`dfs(${r},${c},${i})`)
      const ch = b[r][c]
      path.push([r, c])
      b[r][c] = '#'
      snap(`(${r},${c}) matches '${word[i]}'. Mark it used and look for '${word[i + 1] ?? '✓'}' next.`, 8, {}, 'push')
      if (i + 1 === word.length) { snap(`All ${word.length} letters matched!`, 5); return true }
      for (const [dr, dc] of DIRS) if (dfs(r + dr, c + dc, i + 1)) return true
      b[r][c] = ch
      path.pop()
      snap(`Dead end from (${r},${c}): restore '${ch}' and back up.`, 11, { [`${r},${c}`]: 'bad' }, 'pop')
      calls.pop()
      return false
    }
    snap(`Try every cell as the start of "${word}".`, 13)
    for (let r = 0; r < R; r++)
      for (let c = 0; c < C; c++)
        if (dfs(r, c, 0)) {
          snap('Found the word.', 13)
          frames[frames.length - 1].vars = { result: 'True' }
          return frames
        }
    snap('No starting cell works.', 13)
    frames[frames.length - 1].vars = { result: 'False' }
    return frames
  },
}
