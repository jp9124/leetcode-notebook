import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { DIRS, numGrid } from '../viz/graph'

export const updateMatrix: Problem = {
  id: 542,
  slug: '01-matrix',
  title: '01 Matrix',
  difficulty: 'Medium',
  category: 'Graphs',
  prompt: 'Given a binary matrix, return a matrix where each cell holds the distance to the nearest 0. Moves are up, down, left or right.',
  intuition: 'Running a BFS from every 1 to find its nearest 0 repeats a lot of work. Flip it around: start one BFS from all the 0s at once. The BFS reaches cells in order of distance, so the first time it touches a cell, that is the cell\'s distance to the nearest zero.',
  steps: ['Set every 0 to distance 0 and queue it. Mark the rest unknown (−1).', 'Pop a cell. Give each unknown neighbour distance + 1 and queue it.', 'When the queue empties, every cell has its distance.'],
  time: 'O(R·C)',
  space: 'O(R·C)',
  concepts: ['bfs', 'grid-dfs', 'deque'],
  pitfalls: ['A BFS per 1 cell is O((R·C)²). Multi-source BFS visits each cell once.', 'Use −1 (unknown) as the visited mark. Distance 0 is a real value.'],
  code: `from collections import deque

def updateMatrix(mat):
    R, C = len(mat), len(mat[0])
    dist = [[-1] * C for _ in range(R)]
    q = deque()
    for r in range(R):
        for c in range(C):
            if mat[r][c] == 0:
                dist[r][c] = 0
                q.append((r, c))
    while q:
        r, c = q.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                q.append((nr, nc))
    return dist`,
  examples: [
    { label: 'Small', input: { mat: [[0, 0, 0], [0, 1, 0], [1, 1, 1]] } },
    { label: 'One zero', input: { mat: [[1, 1, 1, 1], [1, 1, 1, 1], [1, 0, 1, 1], [1, 1, 1, 1]] } },
  ],
  visualize(input) {
    const mat = numGrid(input, 'mat', 6, 7)
    if (mat.flat().some((x) => x !== 0 && x !== 1)) throw new Error('mat may only contain 0 and 1')
    if (!mat.flat().includes(0)) throw new Error('mat needs at least one 0')
    const R = mat.length, C = mat[0].length
    const { frames, push } = recorder()
    const dist: number[][] = mat.map((row) => row.map((x) => (x === 0 ? 0 : -1)))
    const q: [number, number][] = []
    mat.forEach((row, r) => row.forEach((x, c) => { if (x === 0) q.push([r, c]) }))
    const snap = (note: string, line: number, from?: [number, number], to?: [number, number]) => {
      const tones: Record<string, Tone> = {}
      dist.forEach((row, r) => row.forEach((d, c) => { if (d === 0) tones[`${r},${c}`] = 'muted'; else if (d > 0) tones[`${r},${c}`] = 'found' }))
      if (from) tones[`${from[0]},${from[1]}`] = 'compare'
      if (to) tones[`${to[0]},${to[1]}`] = 'active'
      push({ note, line, grids: [{ label: 'distance to nearest 0 (blank = unknown)', cells: dist.map((row) => row.map((d) => (d < 0 ? null : d))), tones }], vars: { queued: q.length } })
    }
    snap(`All ${q.length} zero${q.length === 1 ? '' : 's'} start in the queue at distance 0.`, 11)
    for (let h = 0; h < q.length; h++) {
      const [r, c] = q[h]
      for (const [dr, dc] of DIRS) {
        const nr = r + dr, nc = c + dc
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && dist[nr][nc] === -1) {
          dist[nr][nc] = dist[r][c] + 1
          q.push([nr, nc])
          snap(`(${nr}, ${nc}) is first reached from (${r}, ${c}), so its distance is ${dist[nr][nc]}.`, 17, [r, c], [nr, nc])
        }
      }
    }
    snap('The queue is empty. Every cell holds its distance to the nearest 0.', 19)
    frames[frames.length - 1].vars = { result: JSON.stringify(dist) }
    return frames
  },
}
