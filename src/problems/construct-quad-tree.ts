import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const constructQuadTree: Problem = {
  id: 427,
  slug: 'construct-quad-tree',
  title: 'Construct Quad Tree',
  difficulty: 'Medium',
  category: 'Divide & Conquer',
  prompt: 'Represent an n × n grid of 0s and 1s (n a power of 2) as a quad tree. A square whose values are all the same becomes a leaf. Otherwise it splits into four quadrants: top-left, top-right, bottom-left and bottom-right.',
  intuition: 'This is divide and conquer on squares. If every cell of the square matches its first cell, the whole square is one leaf. If not, split it into four half-size squares, build each recursively, and make an internal node with those four children.',
  steps: ['build(r, c, size): if the square is uniform, return a leaf with that value.', 'Otherwise h = size / 2. Build the four quadrants starting at (r, c), (r, c+h), (r+h, c) and (r+h, c+h).', 'Return an internal node with those children.'],
  time: 'O(n² log n): each level rescans its squares',
  space: 'O(log n) recursion, plus the tree',
  concepts: ['dfs-recursion'],
  pitfalls: ['For an internal node, the value is arbitrary. Only isLeaf and the children matter.', 'Building the children first and merging four equal leaves avoids the rescans and gives O(n²).'],
  code: `def construct(grid):
    def build(r, c, size):
        first = grid[r][c]
        if all(grid[i][j] == first for i in range(r, r + size) for j in range(c, c + size)):
            return Node(first == 1, True)          # uniform square: a leaf
        h = size // 2
        return Node(True, False, build(r, c, h), build(r, c + h, h),
                    build(r + h, c, h), build(r + h, c + h, h))
    return build(0, 0, len(grid))`,
  examples: [
    { label: '2 × 2', input: { grid: [[0, 1], [1, 0]] } },
    { label: '8 × 8', input: { grid: [[1, 1, 1, 1, 0, 0, 0, 0], [1, 1, 1, 1, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 0, 0, 0, 0], [1, 1, 1, 1, 0, 0, 0, 0], [1, 1, 1, 1, 0, 0, 0, 0], [1, 1, 1, 1, 0, 0, 0, 0]] } },
  ],
  visualize(input) {
    const g = input?.grid
    const n = Array.isArray(g) ? g.length : 0
    if (![1, 2, 4, 8].includes(n) || !g.every((r: unknown) => Array.isArray(r) && r.length === n && r.every((x) => x === 0 || x === 1))) throw new Error('"grid" must be an n × n grid of 0s and 1s, with n = 1, 2, 4 or 8')
    const { frames, push } = recorder()
    type Q = { val: boolean; leaf: boolean; kids: Q[] }
    const leaves: Record<string, Tone> = {}
    let colour = 0
    const show = (r: number, c: number, size: number, tone: Tone) => {
      const tones: Record<string, Tone> = { ...leaves }
      for (let i = r; i < r + size; i++) for (let j = c; j < c + size; j++) tones[`${i},${j}`] = tone
      return [{ cells: g.map((row: number[]) => row.map(String)), tones }]
    }
    const build = (r: number, c: number, size: number): Q => {
      const first = g[r][c]
      let uniform = true
      for (let i = r; i < r + size && uniform; i++) for (let j = c; j < c + size; j++) if (g[i][j] !== first) { uniform = false; break }
      if (uniform) {
        const tone: Tone = colour++ % 2 ? 'found' : 'compare'
        for (let i = r; i < r + size; i++) for (let j = c; j < c + size; j++) leaves[`${i},${j}`] = tone
        push({ note: `The ${size}×${size} square at (${r}, ${c}) is all ${first}s: a leaf.`, line: 5, grids: show(r, c, 0, 'active') })
        return { val: first === 1, leaf: true, kids: [] }
      }
      push({ note: `The ${size}×${size} square at (${r}, ${c}) is mixed. Split it into four.`, line: 7, grids: show(r, c, size, 'active') })
      const h = size / 2
      return { val: true, leaf: false, kids: [build(r, c, h), build(r, c + h, h), build(r + h, c, h), build(r + h, c + h, h)] }
    }
    const root = build(0, 0, n)
    const out: ([number, number] | null)[] = []
    const q: (Q | null)[] = [root]
    while (q.length) {
      const x = q.shift()!
      if (!x) { out.push(null); continue }
      out.push([x.leaf ? 1 : 0, x.val ? 1 : 0])
      q.push(...(x.leaf ? [null, null, null, null] : x.kids))
    }
    while (out.length && out[out.length - 1] === null) out.pop()
    push({ note: `The quad tree has ${out.filter(Boolean).length} nodes (shown in LeetCode's [isLeaf, val] format).`, line: 9, grids: show(0, 0, 0, 'active'), vars: { result: JSON.stringify(out) } })
    return frames
  },
}
