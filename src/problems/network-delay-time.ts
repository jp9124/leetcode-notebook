import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { heapTree, heappop, heappush, tupleLt } from '../viz/heap'
import { weightedEdges } from '../viz/weighted'

export const networkDelayTime: Problem = {
  id: 743,
  slug: 'network-delay-time',
  title: 'Network Delay Time',
  difficulty: 'Medium',
  category: 'Advanced Graphs',
  prompt: 'Nodes 1..n are connected by directed edges `times[i] = [u, v, w]`, where w is the travel time. A signal is sent from node k. Return the time until every node has received it, or −1 if some node never does.',
  intuition: 'Each node receives the signal at its shortest-path distance from k, so the answer is the largest of those distances. The weights are non-negative, so Dijkstra applies: always settle the closest unsettled node next, using a min-heap. A node\'s first pop is its true shortest distance.',
  steps: ['Heap = [(0, k)].', 'Pop (d, u). If u is already settled, skip it. Otherwise dist[u] = d.', 'For each edge u→v with weight w where v isn\'t settled, push (d + w, v).', 'If every node is settled → the max distance, otherwise −1.'],
  time: 'O(E log E)',
  space: 'O(V + E)',
  concepts: ['shortest-path', 'heap', 'graph'],
  pitfalls: ['Dijkstra needs non-negative weights.', 'The answer is the maximum shortest distance, not the sum.'],
  code: `import heapq
from collections import defaultdict

def networkDelayTime(times, n, k):
    adj = defaultdict(list)
    for u, v, w in times:
        adj[u].append((v, w))
    dist = {}
    heap = [(0, k)]
    while heap:
        d, u = heapq.heappop(heap)
        if u in dist:
            continue
        dist[u] = d                    # the first pop is the shortest distance
        for v, w in adj[u]:
            if v not in dist:
                heapq.heappush(heap, (d + w, v))
    return max(dist.values()) if len(dist) == n else -1`,
  examples: [
    { label: 'Classic', input: { times: [[2, 1, 1], [2, 3, 1], [3, 4, 1]], n: 4, k: 2 } },
    { label: 'Shortcut', input: { times: [[1, 2, 9], [1, 3, 2], [3, 2, 3], [2, 4, 1], [3, 4, 8]], n: 4, k: 1 } },
    { label: 'Unreachable', input: { times: [[1, 2, 1]], n: 2, k: 2 } },
  ],
  visualize(input) {
    const n = integer(input, 'n', 1, 7)
    const k = integer(input, 'k', 1, n)
    const times = weightedEdges(input, 'times', n, 1)
    const adj: Record<number, [number, number][]> = {}
    for (const [u, v, w] of times) (adj[u] ??= []).push([v, w])
    const nodes = Array.from({ length: n }, (_, i) => i + 1)
    const edges = times.map(([u, v]) => [u, v] as [number, number])
    const weights = Object.fromEntries(times.map(([u, v, w]) => [`${u}-${v}`, w]))
    const dist: Record<number, number> = {}
    const heap: number[][] = [[0, k]]
    const et: Record<string, Tone> = {}
    const { frames, push } = recorder()
    const snap = (note: string, line: number, at?: number) => {
      const tones: Record<string, Tone> = {}
      Object.keys(dist).forEach((u) => (tones[u] = 'found'))
      if (at !== undefined) tones[at] = 'active'
      push({ note, line, graphs: [{ nodes, edges, directed: true, weights, tones, edgeTones: { ...et }, badges: Object.fromEntries(Object.entries(dist).map(([u, d]) => [u, `d=${d}`])) }], trees: [heapTree(heap.map(([d, u]) => `${d}:${u}`), 'min-heap (dist:node)')] })
    }
    snap(`Send the signal from ${k} at time 0.`, 9)
    while (heap.length) {
      const [d, u] = heappop(heap, tupleLt)
      if (u in dist) { snap(`Pop (${d}, ${u}): ${u} was already reached sooner, so skip it.`, 13, u); continue }
      dist[u] = d
      const pushed: string[] = []
      for (const [v, w] of adj[u] ?? []) if (!(v in dist)) { heappush(heap, [d + w, v], tupleLt); et[`${u}-${v}`] = 'compare'; pushed.push(`${v} at ${d + w}`) }
      snap(`Pop (${d}, ${u}): node ${u} gets the signal at time ${d}.${pushed.length ? ` Push ${pushed.join(', ')}.` : ''}`, 17, u)
    }
    const ok = Object.keys(dist).length === n
    const res = ok ? Math.max(...Object.values(dist)) : -1
    snap(ok ? `Every node is reached. The last one is at time ${res}.` : `${n - Object.keys(dist).length} node(s) never get the signal: −1.`, 18)
    frames[frames.length - 1].vars = { result: res }
    return frames
  },
}
