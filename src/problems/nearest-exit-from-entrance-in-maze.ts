import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { charGrid, DIRS } from '../viz/graph'

export const nearestExit: Problem = {
  id: 1926,
  slug: 'nearest-exit-from-entrance-in-maze',
  title: 'Nearest Exit from Entrance in Maze',
  difficulty: 'Medium',
  category: 'Graphs - BFS',
  prompt: 'In a maze of `.` (open) and `+` (wall), return the fewest steps from `entrance` to an exit, which is any open cell on the border other than the entrance itself. Return −1 if there is none.',
  intuition: 'Every step costs the same, so BFS finds shortest paths: it reaches all cells 1 step away before any cell 2 steps away. The first border cell it reaches is the nearest exit. Mark cells visited as they\'re queued (here by turning them into walls), and never count the entrance as an exit.',
  steps: ['Queue the entrance with 0 steps and mark it visited.', 'Pop a cell and try its 4 neighbours. Skip walls, visited cells and anything outside the grid.', 'An open neighbour on the border is the answer: steps + 1. Otherwise mark it and queue it.'],
  time: 'O(R × C)',
  space: 'O(R × C)',
  concepts: ['bfs', 'grid-dfs', 'deque'],
  pitfalls: ['The entrance itself doesn\'t count as an exit, even if it\'s on the border. Checking neighbours (not the popped cell) takes care of that.', 'Mark cells when you queue them. Marking them when popped lets one cell be queued many times.'],
  code: `from collections import deque

def nearestExit(maze, entrance):
    R, C = len(maze), len(maze[0])
    q = deque([(entrance[0], entrance[1], 0)])
    maze[entrance[0]][entrance[1]] = '+'   # mark visited by walling it off
    while q:
        r, c, steps = q.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and maze[nr][nc] == '.':
                if nr in (0, R - 1) or nc in (0, C - 1):
                    return steps + 1   # first border cell reached is the nearest exit
                maze[nr][nc] = '+'
                q.append((nr, nc, steps + 1))
    return -1`,
  examples: [
    { label: 'One step', input: { maze: [['+', '+', '.', '+'], ['.', '.', '.', '+'], ['+', '+', '+', '.']], entrance: [1, 2] } },
    { label: 'Across', input: { maze: [['+', '+', '+'], ['.', '.', '.'], ['+', '+', '+']], entrance: [1, 0] } },
    { label: 'No exit', input: { maze: [['.', '+']], entrance: [0, 0] } },
  ],
  visualize(input) {
    const maze = charGrid(input, 'maze', 6, 7)
    if (maze.some((r) => r.some((c) => c !== '.' && c !== '+'))) throw new Error('maze cells must be "." or "+"')
    const e = input?.entrance
    if (!Array.isArray(e) || e.length !== 2) throw new Error('"entrance" must be [row, col]')
    const er = integer({ v: e[0] }, 'v', 0, maze.length - 1), ec = integer({ v: e[1] }, 'v', 0, maze[0].length - 1)
    if (maze[er][ec] !== '.') throw new Error('the entrance must be an open cell')
    const R = maze.length, C = maze[0].length
    const { frames, push } = recorder()
    const dist: (number | null)[][] = maze.map((row) => row.map(() => null))
    const tones: Record<string, Tone> = {}
    const cells = () => maze.map((row, r) => row.map((ch, c) => (dist[r][c] !== null ? dist[r][c] : ch === '+' ? '█' : '')))
    const q: [number, number, number][] = [[er, ec, 0]]
    dist[er][ec] = 0; tones[`${er},${ec}`] = 'compare'
    const g = maze.map((row) => [...row]); g[er][ec] = '+'
    push({ note: 'Start at the entrance with 0 steps. It\'s marked visited and never counts as an exit.', line: 6, grids: [{ cells: cells(), tones: { ...tones }, pointers: { entrance: [er, ec] } }] })
    while (q.length) {
      const [r, c, steps] = q.shift()!
      for (const [dr, dc] of DIRS) {
        const nr = r + dr, nc = c + dc
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && g[nr][nc] === '.') {
          dist[nr][nc] = steps + 1
          if (nr === 0 || nr === R - 1 || nc === 0 || nc === C - 1) {
            tones[`${nr},${nc}`] = 'found'
            push({ note: `(${nr}, ${nc}) is an open border cell, ${steps + 1} step${steps ? 's' : ''} away: the nearest exit.`, line: 13, grids: [{ cells: cells(), tones: { ...tones }, pointers: { entrance: [er, ec] } }], vars: { result: steps + 1 } })
            return frames
          }
          g[nr][nc] = '+'; tones[`${nr},${nc}`] = 'active'
          q.push([nr, nc, steps + 1])
          push({ note: `Reach (${nr}, ${nc}) in ${steps + 1} step${steps ? 's' : ''}. It's not on the border, so queue it.`, line: 15, grids: [{ cells: cells(), tones: { ...tones }, pointers: { entrance: [er, ec] } }] })
          tones[`${nr},${nc}`] = 'compare'
        }
      }
    }
    push({ note: 'The queue is empty, and no border cell was reachable. Return −1.', line: 16, grids: [{ cells: cells(), tones: { ...tones }, pointers: { entrance: [er, ec] } }], vars: { result: -1 } })
    return frames
  },
}
