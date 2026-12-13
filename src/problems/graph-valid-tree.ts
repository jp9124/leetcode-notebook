import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { edgeList } from '../viz/graph'

export const validTree: Problem = {
  id: 261,
  slug: 'graph-valid-tree',
  title: 'Graph Valid Tree',
  difficulty: 'Medium',
  category: 'Graph',
  prompt: 'Given `n` nodes labelled 0..n−1 and a list of undirected `edges`, return `true` if the edges form a valid tree: connected, with no cycles.',
  intuition: 'A tree on n nodes has exactly n − 1 edges. With exactly n − 1 edges, "no cycle" and "connected" become the same condition. So check the count, then use Union-Find to look for a cycle: if an edge joins two nodes that are already in the same group, it closes a loop.',
  steps: [
    'If len(edges) ≠ n − 1, return False immediately.',
    'Union-Find: each node starts as its own group.',
    'For each edge (a, b): if find(a) == find(b), they are already connected, so this edge makes a cycle. Otherwise merge the two groups.',
  ],
  time: 'O(n · α(n)) ≈ O(n)',
  space: 'O(n)',
  concepts: ['union-find', 'graph'],
  pitfalls: ['The edge-count check is what makes "no cycle" enough. Without it, you also need to check connectivity.'],
  code: `def validTree(n, edges):
    if len(edges) != n - 1:
        return False
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:
            return False        # a and b already connected → cycle
        parent[ra] = rb
    return True`,
  examples: [
    { label: 'Tree', input: { n: 5, edges: [[0, 1], [0, 2], [0, 3], [1, 4]] } },
    { label: 'Cycle', input: { n: 5, edges: [[0, 1], [1, 2], [2, 3], [1, 3]] } },
    { label: 'Too many', input: { n: 4, edges: [[0, 1], [1, 2], [2, 3], [3, 0]] } },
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
    const snap = (note: string, line: number, tones: Record<string, Tone> = {}) =>
      push({ note, line, graphs: [{ nodes, edges, tones, edgeTones: et, badges: Object.fromEntries(nodes.map((i) => [i, `root ${find(i)}`])) }], aux: [{ kind: 'row', label: 'parent', values: [...parent] }] })
    if (edges.length !== n - 1) {
      snap(`${edges.length} edges, but a tree on ${n} nodes has exactly ${n - 1}. Return False.`, 3)
      frames[0].vars = { result: 'False' }
      return frames
    }
    snap(`${edges.length} = n − 1 edges ✓. Every node starts in its own group.`, 4)
    for (const [a, b] of edges) {
      const ra = find(a), rb = find(b)
      et[`${a}-${b}`] = 'active'
      snap(`Edge ${a}–${b}: find(${a}) = ${ra}, find(${b}) = ${rb}.`, 11, { [a]: 'active', [b]: 'active' })
      if (ra === rb) {
        et[`${a}-${b}`] = 'bad'
        snap(`Same root, so ${a} and ${b} were already connected. This edge closes a cycle. Return False.`, 13, { [a]: 'bad', [b]: 'bad' })
        frames[frames.length - 1].vars = { result: 'False' }
        return frames
      }
      parent[ra] = rb
      et[`${a}-${b}`] = 'found'
      snap(`Different groups: merge them (parent[${ra}] = ${rb}).`, 14, { [a]: 'found', [b]: 'found' })
    }
    snap('No edge closed a cycle, and the edge count is right: it is a tree.', 15)
    frames[frames.length - 1].vars = { result: 'True' }
    return frames
  },
}
