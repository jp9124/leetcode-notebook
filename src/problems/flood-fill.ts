import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { DIRS, numGrid } from '../viz/graph'

export const floodFill: Problem = {
  id: 733,
  slug: 'flood-fill',
  title: 'Flood Fill',
  difficulty: 'Easy',
  category: 'Graphs',
  prompt: 'Given an image as a grid of pixel colours, a starting pixel (sr, sc) and a new colour, repaint the starting pixel and every pixel connected to it (4-directionally) through pixels of the same original colour. Return the image.',
  intuition: 'This is the paint-bucket tool. Remember the starting colour, then run a DFS from the start that repaints each matching pixel and spreads to its four neighbours. Repainting a pixel also marks it visited, because it no longer matches the original colour. The one trap: if the new colour equals the old one, nothing ever stops matching and the DFS loops forever, so return early.',
  steps: ['Record start = image[sr][sc]. If it already equals color, return the image unchanged.', 'DFS(r, c): stop if out of bounds or the pixel isn\'t start. Otherwise paint it and recurse in all four directions.', 'Run DFS from (sr, sc) and return the image.'],
  time: 'O(R·C)',
  space: 'O(R·C) recursion in the worst case',
  concepts: ['grid-dfs', 'dfs-recursion'],
  pitfalls: ['Without the start == color check, painted pixels still match start and the DFS never ends.'],
  code: `def floodFill(image, sr, sc, color):
    start = image[sr][sc]
    if start == color:
        return image
    R, C = len(image), len(image[0])
    def dfs(r, c):
        if not (0 <= r < R and 0 <= c < C) or image[r][c] != start:
            return
        image[r][c] = color             # painting also marks it visited
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            dfs(r + dr, c + dc)
    dfs(sr, sc)
    return image`,
  examples: [
    { label: 'Classic', input: { image: [[1, 1, 1], [1, 1, 0], [1, 0, 1]], sr: 1, sc: 1, color: 2 } },
    { label: 'Same colour', input: { image: [[0, 0, 0], [0, 0, 0]], sr: 0, sc: 0, color: 0 } },
    { label: 'Winding region', input: { image: [[3, 3, 0, 3], [0, 3, 0, 3], [3, 3, 3, 3], [3, 0, 0, 1]], sr: 0, sc: 0, color: 7 } },
  ],
  visualize(input) {
    const img = numGrid(input, 'image', 6, 7).map((r) => [...r])
    const R = img.length, C = img[0].length
    const sr = integer(input, 'sr', 0, R - 1), sc = integer(input, 'sc', 0, C - 1)
    const color = integer(input, 'color', 0, 65535)
    const { frames, push } = recorder()
    const start = img[sr][sc]
    const painted = new Set<string>()
    const snap = (note: string, line: number, cur?: string) => {
      const tones: Record<string, Tone> = {}
      painted.forEach((k) => (tones[k] = 'found'))
      if (cur) tones[cur] = 'active'
      push({ note, line, grids: [{ label: 'image', cells: img, tones }], vars: { start, color } })
    }
    snap(`The starting pixel has colour ${start}. Every pixel connected to it through colour ${start} becomes ${color}.`, 2, `${sr},${sc}`)
    if (start === color) {
      snap(`It is already colour ${color}, so nothing changes. Without this check the DFS would never stop.`, 4)
    } else {
      const dfs = (r: number, c: number) => {
        if (r < 0 || r >= R || c < 0 || c >= C || img[r][c] !== start) return
        img[r][c] = color
        painted.add(`${r},${c}`)
        snap(`Paint (${r}, ${c}) and spread to its neighbours.`, 9, `${r},${c}`)
        for (const [dr, dc] of DIRS) dfs(r + dr, c + dc)
      }
      dfs(sr, sc)
      snap(`Done: ${painted.size} pixel${painted.size === 1 ? '' : 's'} repainted.`, 13)
    }
    frames[frames.length - 1].vars = { result: JSON.stringify(img) }
    return frames
  },
}
