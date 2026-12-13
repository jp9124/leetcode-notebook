import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { DIRS, numGrid } from '../viz/graph'

const INF = 2147483647

export const wallsAndGates: Problem = {
  id: 286,
  slug: 'walls-and-gates',
  title: 'Walls and Gates',
  difficulty: 'Medium',
  category: 'Graphs',
  prompt: 'In a grid, −1 is a wall, 0 is a gate and INF (2³¹ − 1) is an empty room. Fill each room with the distance to its nearest gate, in place. Rooms that can\'t reach any gate stay INF.',
  intuition: 'Run BFS from all the gates at once. Because BFS spreads outward in rings, the first time a room is reached is from its nearest gate, so its distance is final. An INF value doubles as "not visited yet".',
  steps: ['Queue every gate.', 'Pop a cell. Every INF neighbour gets distance + 1 and joins the queue.'],
  time: 'O(R·C)',
  space: 'O(R·C)',
  concepts: ['bfs', 'grid-dfs', 'deque'],
  pitfalls: ['Running a separate BFS from each room (or each gate) is O((R·C)²). Multi-source BFS does it all in one pass.'],
  code: `from collections import deque

def wallsAndGates(rooms):
    INF = 2**31 - 1
    R, C = len(rooms), len(rooms[0])
    q = deque((r, c) for r in range(R) for c in range(C) if rooms[r][c] == 0)
    while q:
        r, c = q.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and rooms[nr][nc] == INF:
                rooms[nr][nc] = rooms[r][c] + 1
                q.append((nr, nc))`,
  examples: [{ label: 'Classic', input: { rooms: [[INF, -1, 0, INF], [INF, INF, INF, -1], [INF, -1, INF, -1], [0, -1, INF, INF]] } }],
  visualize(input) {
    const g = numGrid(input, 'rooms', 6, 6).map((r) => [...r])
    if (g.flat().some((x) => x !== -1 && x !== 0 && x !== INF)) throw new Error(`rooms may only contain -1, 0 and ${INF}`)
    const R = g.length, C = g[0].length
    const { frames, push } = recorder()
    const q: [number, number][] = []
    g.forEach((row, r) => row.forEach((x, c) => { if (x === 0) q.push([r, c]) }))
    const snap = (note: string, line: number, at?: [number, number]) => {
      const tones: Record<string, Tone> = {}
      g.forEach((row, r) => row.forEach((x, c) => { if (x !== INF) tones[`${r},${c}`] = x === -1 ? 'muted' : x === 0 ? 'bad' : 'found' }))
      if (at) tones[`${at[0]},${at[1]}`] = 'active'
      push({ note, line, grids: [{ label: 'red = gate, grey = wall, ∞ = not reached', cells: g.map((row) => row.map((x) => (x === -1 ? '■' : x === INF ? '∞' : x))), tones }], aux: [{ kind: 'list', label: 'q', items: q.map(([r, c]) => `${r},${c}`) }] })
    }
    snap(`BFS from all ${q.length} gates at once.`, 6)
    while (q.length) {
      const [r, c] = q.shift()!
      const filled: string[] = []
      for (const [dr, dc] of DIRS) {
        const nr = r + dr, nc = c + dc
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && g[nr][nc] === INF) { g[nr][nc] = g[r][c] + 1; q.push([nr, nc]); filled.push(`(${nr},${nc})`) }
      }
      snap(filled.length ? `From (${r},${c}) at distance ${g[r][c]}: ${filled.join(', ')} get distance ${g[r][c] + 1}.` : `(${r},${c}) has no unvisited rooms next to it.`, 12, [r, c])
    }
    snap('Every reachable room holds its distance to the nearest gate.', 13)
    frames[frames.length - 1].vars = { result: JSON.stringify(g) }
    return frames
  },
}
