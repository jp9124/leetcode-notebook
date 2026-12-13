import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const findRedundantConnection: Problem = {
  id: 684,
  slug: 'redundant-connection',
  title: 'Redundant Connection',
  difficulty: 'Medium',
  category: 'Graphs',
  prompt: 'A tree with n nodes (labelled 1..n) had one extra edge added. Return the edge whose removal leaves a tree. If several would work, return the one that appears last in the input.',
  intuition: 'Add the edges one by one with Union-Find. The first edge that joins two nodes that are already connected closes the cycle, so it is the redundant one. Every earlier edge merged two separate groups, which is what a tree edge does.',
  steps: ['parent[i] = i.', 'For each edge (a, b): find both roots.', 'Same root → return [a, b]. Otherwise union them.'],
  time: 'O(n · α(n))',
  space: 'O(n)',
  concepts: ['union-find', 'graph'],
  pitfalls: ['"The last one in the input" is automatically satisfied: the edge that closes the cycle is the last cycle edge to be processed.'],
  code: `def findRedundantConnection(edges):
    parent = list(range(len(edges) + 1))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:
            return [a, b]              # a and b were already connected
        parent[ra] = rb`,
  examples: [{ label: 'Triangle', input: { edges: [[1, 2], [1, 3], [2, 3]] } }, { label: 'Bigger', input: { edges: [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]] } }],
  visualize(input) {
    const edges = input?.edges
    if (!Array.isArray(edges) || edges.length < 3 || edges.length > 9 || !edges.every((e) => Array.isArray(e) && e.length === 2 && e.every((x: unknown) => Number.isInteger(x) && (x as number) >= 1 && (x as number) <= edges.length)))
      throw new Error('"edges" must be 3–9 pairs of node labels 1..n')
    const n = edges.length
    const nodes = Array.from({ length: n }, (_, i) => i + 1)
    const parent = Array.from({ length: n + 1 }, (_, i) => i)
    const find = (x: number) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x] } return x }
    const { frames, push } = recorder()
    const et: Record<string, Tone> = Object.fromEntries(edges.map(([a, b]: number[]) => [`${a}-${b}`, 'muted' as Tone]))
    const snap = (note: string, line: number, tones: Record<string, Tone> = {}) => push({ note, line, graphs: [{ nodes, edges, tones, edgeTones: et, badges: Object.fromEntries(nodes.map((i) => [i, `root ${find(i)}`])) }] })
    snap('Add the edges one at a time.', 2)
    for (const [a, b] of edges as number[][]) {
      const ra = find(a), rb = find(b)
      if (ra === rb) { et[`${a}-${b}`] = 'bad'; snap(`${a} and ${b} already share root ${ra}, so this edge closes a cycle. Return [${a}, ${b}].`, 11, { [a]: 'bad', [b]: 'bad' }); frames[frames.length - 1].vars = { result: `[${a}, ${b}]` }; return frames }
      parent[ra] = rb; et[`${a}-${b}`] = 'found'
      snap(`${a}–${b}: different groups, so merge them.`, 12, { [a]: 'found', [b]: 'found' })
    }
    snap('No redundant edge found.', 12)
    return frames
  },
}
