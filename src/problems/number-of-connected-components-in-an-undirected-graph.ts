import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { edgeList } from '../viz/graph'

export const countComponents: Problem = {
  id: 323,
  slug: 'number-of-connected-components-in-an-undirected-graph',
  title: 'Number of Connected Components in an Undirected Graph',
  difficulty: 'Medium',
  category: 'Graph',
  prompt: 'Given `n` nodes labelled 0..n−1 and a list of undirected `edges`, return the number of connected components.',
  intuition: 'Start with n separate components. Each edge that joins two different components merges them, so the count drops by one. Edges inside a component change nothing. Union-Find answers "same component?" almost instantly.',
  steps: [
    'count = n; every node is its own root.',
    'For each edge, find both roots.',
    'Different roots → union them and decrement count.',
  ],
  time: 'O(E · α(n)) ≈ O(E)',
  space: 'O(n)',
  concepts: ['union-find', 'graph'],
  pitfalls: ['DFS from each unvisited node, counting the starts, is an equally good answer.'],
  code: `def countComponents(n, edges):
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    count = n
    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb
            count -= 1
    return count`,
  examples: [
    { label: 'Two parts', input: { n: 5, edges: [[0, 1], [1, 2], [3, 4]] } },
    { label: 'Redundant edge', input: { n: 6, edges: [[0, 1], [1, 2], [2, 0], [4, 5]] } },
  ],
  visualize(input) {
    const n = integer(input, 'n', 1, 8)
    const edges = edgeList(input, 'edges', n)
    const { frames, push } = recorder()
    const nodes = Array.from({ length: n }, (_, i) => i)
    const parent = [...nodes]
    const et: Record<string, Tone> = {}
    edges.forEach(([a, b]) => (et[`${a}-${b}`] = 'muted'))
    const find = (x: number) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x] } return x }
    let count = n
    const snap = (note: string, line: number, tones: Record<string, Tone> = {}) =>
      push({ note, line, vars: { count }, graphs: [{ nodes, edges, tones, edgeTones: et, badges: Object.fromEntries(nodes.map((i) => [i, `root ${find(i)}`])) }], aux: [{ kind: 'row', label: 'parent', values: [...parent] }] })
    snap(`Each of the ${n} nodes is its own component.`, 8)
    for (const [a, b] of edges) {
      const ra = find(a), rb = find(b)
      if (ra !== rb) {
        parent[ra] = rb
        count--
        et[`${a}-${b}`] = 'found'
        snap(`Edge ${a}–${b} joins two components (roots ${ra} and ${rb}). Merge them. count = ${count}.`, 13, { [a]: 'found', [b]: 'found' })
      } else {
        et[`${a}-${b}`] = 'compare'
        snap(`Edge ${a}–${b}: both already have root ${ra}. Nothing changes.`, 11, { [a]: 'compare', [b]: 'compare' })
      }
    }
    snap(`${count} connected component${count === 1 ? '' : 's'}.`, 14)
    frames[frames.length - 1].vars = { result: count }
    return frames
  },
}
