import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { edgeList } from '../viz/graph'

export const minReorder: Problem = {
  id: 1466,
  slug: 'reorder-routes-to-make-all-paths-lead-to-the-city-zero',
  title: 'Reorder Routes to Make All Paths Lead to the City Zero',
  difficulty: 'Medium',
  category: 'Graphs - DFS',
  prompt: '`n` cities are joined by n − 1 one-way roads that form a tree if you ignore direction. Return the minimum number of roads to reverse so that every city can reach city 0.',
  intuition: 'Ignoring direction, the roads form a tree, so each city has one path to 0. Walk outward from 0. Every road you cross while moving away from 0 must point toward 0 in the final answer. If the original road points away (it\'s the same direction you\'re walking), it has to be flipped. Store each road both ways, with cost 1 for the original direction and 0 for the reverse, and add up the costs along the traversal.',
  steps: ['For each road a → b: add (b, cost 1) to a\'s list and (a, cost 0) to b\'s.', 'DFS from 0. Crossing an edge to an unseen city adds its cost.', 'The total cost is the number of flips.'],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['graph', 'dfs-recursion'],
  pitfalls: ['The graph has to be traversed as undirected, or you can\'t reach the cities whose roads point the wrong way.'],
  code: `def minReorder(n, connections):
    adj = [[] for _ in range(n)]
    for a, b in connections:
        adj[a].append((b, 1))          # original direction a → b: needs flipping
        adj[b].append((a, 0))          # the reverse direction is free
    seen = {0}
    stack = [0]
    flips = 0
    while stack:
        city = stack.pop()
        for nxt, cost in adj[city]:
            if nxt not in seen:        # edges point away from 0: flip them
                seen.add(nxt)
                flips += cost
                stack.append(nxt)
    return flips`,
  examples: [
    { label: 'Three flips', input: { n: 6, connections: [[0, 1], [1, 3], [2, 3], [4, 0], [4, 5]] } },
    { label: 'Two flips', input: { n: 5, connections: [[1, 0], [1, 2], [3, 2], [3, 4]] } },
  ],
  visualize(input) {
    const n = integer(input, 'n', 2, 9)
    const conns = edgeList(input, 'connections', n, 8)
    if (conns.length !== n - 1) throw new Error('"connections" must have exactly n − 1 roads')
    const { frames, push } = recorder()
    const adj: [number, number][][] = Array.from({ length: n }, () => [])
    for (const [a, b] of conns) { adj[a].push([b, 1]); adj[b].push([a, 0]) }
    const seen = new Set([0]), stack = [0]
    const edgeTones: Record<string, Tone> = {}
    let flips = 0
    const graph = (cur: number) => ({ nodes: [...Array(n).keys()], edges: conns.map(([a, b]) => [a, b] as [number, number]), directed: true, edgeTones: { ...edgeTones }, tones: { ...Object.fromEntries([...seen].map((c) => [String(c), 'found'])), [String(cur)]: 'active' } as Record<string, Tone> })
    push({ note: 'Every road is stored both ways: the original direction costs 1 (it would need flipping), the reverse costs 0.', line: 5, graphs: [graph(0)], vars: { flips } })
    while (stack.length) {
      const city = stack.pop()!
      for (const [nxt, cost] of adj[city]) {
        if (seen.has(nxt)) continue
        seen.add(nxt); stack.push(nxt); flips += cost
        const key = cost ? `${city}-${nxt}` : `${nxt}-${city}`
        edgeTones[key] = cost ? 'bad' : 'found'
        push({ note: cost ? `The road ${city} → ${nxt} points away from 0, so flip it. flips = ${flips}.` : `The road ${nxt} → ${city} already points toward 0. Free.`, line: 14, graphs: [graph(nxt)], vars: { flips } })
      }
    }
    push({ note: `${flips} road${flips === 1 ? '' : 's'} must be reversed (the red ones).`, line: 16, graphs: [graph(0)], vars: { result: flips } })
    return frames
  },
}
