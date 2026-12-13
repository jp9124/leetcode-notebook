import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { adjList } from '../viz/graph'
import { callStack } from '../viz/tree'

export const cloneGraph: Problem = {
  id: 133,
  slug: 'clone-graph',
  title: 'Clone Graph',
  difficulty: 'Medium',
  category: 'Graph',
  prompt: 'Given a node in a connected undirected graph, return a deep copy of the graph: brand-new nodes with the same values and the same connections.',
  intuition: 'Walk the graph with DFS, creating each copy the first time you meet a node. The catch is cycles: two neighbours point back at each other. A dict from original to copy fixes that. Before creating a node, check whether it already has a copy and reuse it. The dict also doubles as the visited set.',
  steps: [
    '`clones` maps each original node to its copy.',
    'dfs(n): if n is already cloned, return that copy.',
    'Otherwise create the copy and register it in the dict before recursing (this is what stops infinite loops).',
    'Wire each neighbour: copy.neighbors.append(dfs(nb)).',
  ],
  time: 'O(V + E)',
  space: 'O(V)',
  concepts: ['graph', 'hash-map', 'dfs-recursion'],
  pitfalls: ['Register the copy in `clones` before visiting neighbours. Otherwise a cycle recurses forever.', 'BFS works just as well, with the same dict.'],
  code: `def cloneGraph(node):
    if not node:
        return None
    clones = {}  # original -> copy
    def dfs(n):
        if n in clones:
            return clones[n]
        copy = Node(n.val)
        clones[n] = copy
        for nb in n.neighbors:
            copy.neighbors.append(dfs(nb))
        return copy
    return dfs(node)`,
  examples: [
    { label: 'Square', input: { adjList: [[2, 4], [1, 3], [2, 4], [1, 3]] } },
    { label: 'Triangle + tail', input: { adjList: [[2, 3], [1, 3], [1, 2, 4], [3]] } },
  ],
  visualize(input) {
    const adj = adjList(input, 'adjList', 7)
    const n = adj.length
    if (adj.some((nbs, i) => nbs.some((x) => x < 1 || x > n || x === i + 1 || !adj[x - 1].includes(i + 1))))
      throw new Error('adjList uses 1-indexed node values, and every edge must appear on both sides')
    const nodes = adj.map((_, i) => i + 1)
    const edges: [number, number][] = []
    adj.forEach((nbs, i) => nbs.forEach((x) => { if (i + 1 < x) edges.push([i + 1, x]) }))
    const { frames, push } = recorder()
    const calls: string[] = []
    const tones: Record<string, Tone> = {}
    const copies: number[] = []
    const copyEdges: [string, string][] = []
    const map: [string, string][] = []
    const snap = (note: string, line: number, hot?: 'push' | 'pop', edgeTones: Record<string, Tone> = {}) =>
      push({
        note, line,
        graphs: [
          { label: 'original', nodes, edges, tones, edgeTones },
          { label: 'clone', nodes: copies.map((c) => `${c}'`), edges: copyEdges, tones: Object.fromEntries(copies.map((c) => [`${c}'`, 'found' as Tone])) },
        ],
        aux: [{ kind: 'map', label: 'clones  (original → copy)', entries: map }, callStack(calls, hot)],
      })
    snap('Start the DFS at node 1.', 4)
    const dfs = (v: number, from?: number) => {
      calls.push(`dfs(${v})`)
      const et = from ? { [`${from}-${v}`]: 'active' as Tone, [`${v}-${from}`]: 'active' as Tone } : {}
      if (copies.includes(v)) {
        snap(`${v} already has a copy, so reuse ${v}' (this is what stops the cycle).`, 7, 'push', et)
        calls.pop()
        return
      }
      copies.push(v)
      map.push([String(v), `${v}'`])
      tones[v] = 'active'
      snap(`First visit to ${v}: create ${v}' and record it in clones.`, 9, 'push', et)
      for (const nb of adj[v - 1]) {
        tones[v] = 'compare'
        dfs(nb, v)
        tones[v] = 'active'
        const key = (a: number, b: number) => `${a}'-${b}'`
        if (!copyEdges.some(([a, b]) => a === `${nb}'` && b === `${v}'`) && !copyEdges.some(([a, b]) => `${a}-${b}` === key(v, nb)))
          copyEdges.push([`${v}'`, `${nb}'`])
        snap(`Append ${nb}' to ${v}'.neighbors.`, 11, 'pop')
      }
      tones[v] = 'found'
      snap(`Every neighbour of ${v}' is wired. Return ${v}'.`, 12, 'pop')
      calls.pop()
    }
    dfs(1)
    snap('The clone has the same shape, built entirely from new nodes.', 13)
    frames[frames.length - 1].vars = { result: `${copies.length} nodes copied` }
    return frames
  },
}
