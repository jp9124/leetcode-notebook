import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { numGrid } from '../viz/graph'

export const snakesAndLadders: Problem = {
  id: 909,
  slug: 'snakes-and-ladders',
  title: 'Snakes and Ladders',
  difficulty: 'Medium',
  category: 'Graph BFS',
  prompt: 'An n × n board is numbered 1 to n² in a zigzag, starting at the bottom-left and switching direction each row. Each roll moves you 1–6 squares forward. If a square has a snake or ladder (board value ≠ −1), you must take it. Return the fewest rolls needed to reach n², or −1.',
  intuition: 'Each square is a node and each roll is an edge to one of the next six squares, after taking any snake or ladder. Every edge costs one roll, so BFS from square 1 finds the fewest rolls. The only tricky part is turning a square number into a (row, col) on the zigzag board.',
  steps: ['cell(s): r, c = divmod(s − 1, n). The row is n − 1 − r. The column is c on even r and n − 1 − c on odd r.', 'BFS from square 1 with dist[1] = 0.', 'For each next square s + 1 … s + 6, follow its snake or ladder if it has one. If the destination is new, set dist = dist[s] + 1 and queue it.', 'Return dist when n² is popped, or −1 if the queue empties.'],
  time: 'O(n²)',
  space: 'O(n²)',
  concepts: ['bfs', 'deque', 'hash-map'],
  pitfalls: ['Take a snake or ladder only where a roll lands. You don\'t chain them: landing at the end of a ladder doesn\'t trigger another.', 'Mark the destination visited, not the square the roll landed on.'],
  code: `from collections import deque

def snakesAndLadders(board):
    n = len(board)
    def cell(s):
        r, c = divmod(s - 1, n)
        row = n - 1 - r
        col = c if r % 2 == 0 else n - 1 - c
        return row, col
    dist = {1: 0}
    q = deque([1])
    while q:
        s = q.popleft()
        if s == n * n:
            return dist[s]
        for nxt in range(s + 1, min(s + 6, n * n) + 1):
            r, c = cell(nxt)
            if board[r][c] != -1:
                nxt = board[r][c]           # forced snake or ladder
            if nxt not in dist:
                dist[nxt] = dist[s] + 1
                q.append(nxt)
    return -1`,
  examples: [
    { label: '6 × 6', input: { board: [[-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, 35, -1, -1, 13, -1], [-1, -1, -1, -1, -1, -1], [-1, 15, -1, -1, -1, -1]] } },
    { label: '2 × 2', input: { board: [[-1, -1], [-1, 3]] } },
    { label: 'With a snake', input: { board: [[-1, -1, -1], [-1, -1, -1], [-1, 1, -1]] } },
  ],
  visualize(input) {
    const board = numGrid(input, 'board', 6, 6)
    const n = board.length
    if (board[0].length !== n || n < 2) throw new Error('board must be square, from 2 × 2 to 6 × 6')
    if (board.flat().some((x) => x !== -1 && (x < 1 || x > n * n || !Number.isInteger(x)))) throw new Error(`each value must be −1 or a square from 1 to ${n * n}`)
    const cell = (s: number): [number, number] => {
      const r = Math.floor((s - 1) / n), c = (s - 1) % n
      return [n - 1 - r, r % 2 === 0 ? c : n - 1 - c]
    }
    const labels: string[][] = board.map((row) => row.map(() => ''))
    for (let s = 1; s <= n * n; s++) {
      const [r, c] = cell(s)
      labels[r][c] = board[r][c] === -1 ? String(s) : `${s}→${board[r][c]}`
    }
    const { frames, push } = recorder()
    const dist = new Map<number, number>([[1, 0]])
    const q = [1]
    const snap = (note: string, line: number, cur?: number, fresh: number[] = []) => {
      const tones: Record<string, Tone> = {}
      dist.forEach((_, s) => { const [r, c] = cell(s); tones[`${r},${c}`] = 'found' })
      fresh.forEach((s) => { const [r, c] = cell(s); tones[`${r},${c}`] = 'compare' })
      if (cur !== undefined) { const [r, c] = cell(cur); tones[`${r},${c}`] = 'active' }
      push({ note, line, grids: [{ label: 'board (s→t = forced jump)', cells: labels, tones }], aux: [{ kind: 'map', label: 'rolls to reach', entries: [...dist].map(([s, d]) => [String(s), d]) }], vars: cur !== undefined ? { square: cur, rolls: dist.get(cur)! } : {} })
    }
    snap('Start on square 1 with 0 rolls.', 11, 1)
    let result = -1
    for (let h = 0; h < q.length; h++) {
      const s = q[h]
      if (s === n * n) { result = dist.get(s)!; snap(`Reached square ${n * n} in ${result} roll${result === 1 ? '' : 's'}.`, 15, s); break }
      const fresh: number[] = []
      for (let nx = s + 1; nx <= Math.min(s + 6, n * n); nx++) {
        const [r, c] = cell(nx)
        const dest = board[r][c] !== -1 ? board[r][c] : nx
        if (!dist.has(dest)) { dist.set(dest, dist.get(s)! + 1); q.push(dest); fresh.push(dest) }
      }
      snap(fresh.length ? `From ${s}, one more roll reaches ${fresh.join(', ')} for the first time.` : `From ${s}, every reachable square has already been seen.`, fresh.length ? 21 : 13, s, fresh)
    }
    if (result === -1) snap(`The queue is empty and square ${n * n} was never reached: −1.`, 23)
    frames[frames.length - 1].vars = { result }
    return frames
  },
}
