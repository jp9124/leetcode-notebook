import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { DIRS, numGrid } from '../viz/graph'

export const orangesRotting: Problem = {
  id: 994,
  slug: 'rotting-oranges',
  title: 'Rotting Oranges',
  difficulty: 'Medium',
  category: 'Graphs',
  prompt: 'In a grid, 0 is empty, 1 is a fresh orange and 2 is a rotten one. Every minute, fresh oranges next to a rotten one rot. Return the minutes until no fresh orange remains, or −1 if that never happens.',
  intuition: 'Rot spreads outward from all the rotten oranges at once, one step per minute. That is a multi-source BFS: start the queue with every rotten orange, and each BFS level is one minute. Count the fresh oranges, so that at the end you know whether any were unreachable.',
  steps: ['Queue every rotten orange and count the fresh ones.', 'Each minute, process the whole current level, rotting each fresh neighbour and queueing it.', 'Stop when the queue is empty or nothing fresh is left. If any fresh remain → −1.'],
  time: 'O(R·C)',
  space: 'O(R·C)',
  concepts: ['bfs', 'grid-dfs', 'deque'],
  pitfalls: ['Start with all rotten oranges at once. Separate BFS runs from each one would overcount the minutes.', 'Stop the loop when fresh reaches 0, or you count one extra minute.'],
  code: `from collections import deque

def orangesRotting(grid):
    R, C = len(grid), len(grid[0])
    q = deque((r, c) for r in range(R) for c in range(C) if grid[r][c] == 2)
    fresh = sum(row.count(1) for row in grid)
    minutes = 0
    while q and fresh:
        for _ in range(len(q)):            # one minute = one BFS level
            r, c = q.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    q.append((nr, nc))
        minutes += 1
    return minutes if fresh == 0 else -1`,
  examples: [{ label: 'Classic', input: { grid: [[2, 1, 1], [1, 1, 0], [0, 1, 1]] } }, { label: 'Unreachable', input: { grid: [[2, 1, 1], [0, 1, 1], [1, 0, 1]] } }, { label: 'Two sources', input: { grid: [[2, 1, 1, 1, 1], [1, 1, 0, 1, 1], [0, 1, 1, 1, 2]] } }],
  visualize(input) {
    const g = numGrid(input, 'grid', 6, 7).map((r) => [...r])
    if (g.flat().some((x) => ![0, 1, 2].includes(x))) throw new Error('grid may only contain 0, 1, 2')
    const R = g.length, C = g[0].length
    const { frames, push } = recorder()
    const when: (string | number | null)[][] = g.map((row) => row.map((x) => (x === 2 ? 0 : x === 1 ? '·' : null)))
    let q: [number, number][] = []
    g.forEach((row, r) => row.forEach((x, c) => { if (x === 2) q.push([r, c]) }))
    let fresh = g.flat().filter((x) => x === 1).length
    let minutes = 0
    const snap = (note: string, line: number, newly: [number, number][] = []) => {
      const tones: Record<string, Tone> = {}
      g.forEach((row, r) => row.forEach((x, c) => (tones[`${r},${c}`] = x === 2 ? 'bad' : x === 1 ? 'found' : 'muted')))
      newly.forEach(([r, c]) => (tones[`${r},${c}`] = 'active'))
      push({ note, line, grids: [{ label: 'minute each orange rots (green = still fresh)', cells: when, tones }], vars: { minutes, fresh } })
    }
    snap(`${q.length} rotten orange${q.length === 1 ? '' : 's'} start the spread. ${fresh} are fresh.`, 6)
    while (q.length && fresh) {
      const next: [number, number][] = []
      for (const [r, c] of q) for (const [dr, dc] of DIRS) {
        const nr = r + dr, nc = c + dc
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && g[nr][nc] === 1) { g[nr][nc] = 2; fresh--; when[nr][nc] = minutes + 1; next.push([nr, nc]) }
      }
      minutes++
      q = next
      snap(`Minute ${minutes}: ${next.length} orange${next.length === 1 ? '' : 's'} rot.`, 17, next)
    }
    snap(fresh ? `${fresh} fresh orange${fresh === 1 ? '' : 's'} can never be reached: −1.` : `Everything rotted after ${minutes} minute${minutes === 1 ? '' : 's'}.`, 18)
    frames[frames.length - 1].vars = { result: fresh ? -1 : minutes }
    return frames
  },
}
