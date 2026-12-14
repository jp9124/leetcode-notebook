import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { edgeList } from '../viz/graph'

export const findMinHeightTrees: Problem = {
  id: 310,
  slug: 'minimum-height-trees',
  title: 'Minimum Height Trees',
  difficulty: 'Medium',
  category: 'Graphs',
  prompt: 'Given a tree of n nodes (as an undirected edge list), find every node that, chosen as the root, gives the tree its minimum height.',
  intuition: 'The best roots sit at the middle of the longest path. Find them by peeling the tree like an onion: remove all current leaves together, which creates new leaves, and repeat. Each round shaves one layer off every end of every path at once. When at most 2 nodes remain, those are the centres. There can\'t be 3, because the middle of a path is one node or two adjacent nodes.',
  steps: ['Build adjacency sets. Leaves are the nodes with degree 1.', 'While more than 2 nodes remain: remove every leaf and detach it from its neighbour.', 'A neighbour whose degree drops to 1 becomes a leaf in the next round.', 'The last layer of leaves is the answer.'],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['graph', 'topological-sort', 'bfs'],
  pitfalls: ['Remove leaves one whole layer at a time. Removing them one by one could shave one side of the tree faster than the other.', 'n ≤ 2 is a special case: every node is a centre.'],
  code: `def findMinHeightTrees(n, edges):
    if n <= 2:
        return list(range(n))
    adj = [set() for _ in range(n)]
    for a, b in edges:
        adj[a].add(b)
        adj[b].add(a)
    leaves = [i for i in range(n) if len(adj[i]) == 1]
    remaining = n
    while remaining > 2:
        remaining -= len(leaves)
        new_leaves = []
        for leaf in leaves:
            nb = adj[leaf].pop()
            adj[nb].remove(leaf)
            if len(adj[nb]) == 1:
                new_leaves.append(nb)
        leaves = new_leaves
    return leaves`,
  examples: [
    { label: 'Star', input: { n: 4, edges: [[1, 0], [1, 2], [1, 3]] } },
    { label: 'Two centres', input: { n: 6, edges: [[3, 0], [3, 1], [3, 2], [3, 4], [5, 4]] } },
    { label: 'Long path', input: { n: 7, edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6]] } },
  ],
  visualize(input) {
    const n = integer(input, 'n', 1, 10)
    const edges = edgeList(input, 'edges', n, 9)
    if (edges.length !== n - 1) throw new Error(`a tree on ${n} nodes has exactly ${n - 1} edges`)
    const nodes = Array.from({ length: n }, (_, i) => i)
    const { frames, push } = recorder()
    const removed = new Set<number>()
    const snap = (note: string, line: number, hot: number[]) => {
      const tones: Record<string, Tone> = {}
      removed.forEach((x) => (tones[x] = 'muted'))
      hot.forEach((x) => (tones[x] = line === 19 || line === 3 ? 'found' : 'active'))
      push({ note, line, graphs: [{ label: 'tree (grey = peeled off)', nodes, edges, tones }], vars: { remaining: n - removed.size } })
    }
    if (n <= 2) {
      snap(`With ${n} node${n === 1 ? '' : 's'}, every node is a centre.`, 3, nodes)
      frames[frames.length - 1].vars = { result: JSON.stringify(nodes) }
      return frames
    }
    const adj = nodes.map(() => new Set<number>())
    for (const [a, b] of edges) { adj[a].add(b); adj[b].add(a) }
    let leaves = nodes.filter((i) => adj[i].size === 1)
    snap(`The first layer of leaves: ${leaves.join(', ')}.`, 8, leaves)
    let remaining = n
    while (remaining > 2) {
      remaining -= leaves.length
      const next: number[] = []
      for (const leaf of leaves) {
        const nb = adj[leaf].values().next().value as number
        adj[leaf].delete(nb)
        adj[nb].delete(leaf)
        removed.add(leaf)
        if (adj[nb].size === 1) next.push(nb)
      }
      leaves = next
      snap(`Peel off that layer. ${remaining} node${remaining === 1 ? '' : 's'} remain. New leaves: ${leaves.join(', ')}.`, 18, leaves)
    }
    snap(`At most 2 nodes remain. They are the centres: ${leaves.join(', ')}.`, 19, leaves)
    frames[frames.length - 1].vars = { result: JSON.stringify(leaves) }
    return frames
  },
}
