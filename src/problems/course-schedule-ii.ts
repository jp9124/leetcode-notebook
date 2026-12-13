import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { edgeList } from '../viz/graph'

export const findOrder: Problem = {
  id: 210,
  slug: 'course-schedule-ii',
  title: 'Course Schedule II',
  difficulty: 'Medium',
  category: 'Graphs',
  prompt: 'Same setup as Course Schedule, but return one valid order to take all the courses, or [] if that is impossible.',
  intuition: 'Kahn\'s algorithm already produces an order: the sequence in which courses leave the queue is a topological order. Record it. If it ends up shorter than numCourses, a cycle trapped the rest.',
  steps: ['Build the adjacency list and indegrees.', 'Queue the courses with indegree 0.', 'Pop → append to the order, and decrement each dependant\'s indegree (queue it at 0).', 'Return the order if it is complete, otherwise [].'],
  time: 'O(V + E)',
  space: 'O(V + E)',
  concepts: ['topological-sort', 'graph', 'bfs'],
  pitfalls: ['Several orders can be valid. Any of them is accepted.'],
  code: `from collections import deque

def findOrder(numCourses, prerequisites):
    adj = [[] for _ in range(numCourses)]
    indeg = [0] * numCourses
    for course, pre in prerequisites:
        adj[pre].append(course)
        indeg[course] += 1
    q = deque(c for c in range(numCourses) if indeg[c] == 0)
    order = []
    while q:
        c = q.popleft()
        order.append(c)
        for nxt in adj[c]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                q.append(nxt)
    return order if len(order) == numCourses else []`,
  examples: [{ label: 'Diamond', input: { numCourses: 4, prerequisites: [[1, 0], [2, 0], [3, 1], [3, 2]] } }, { label: 'Cycle', input: { numCourses: 3, prerequisites: [[1, 0], [2, 1], [0, 2]] } }],
  visualize(input) {
    const n = integer(input, 'numCourses', 1, 8)
    const pre = edgeList(input, 'prerequisites', n)
    const { frames, push } = recorder()
    const adj: number[][] = Array.from({ length: n }, () => [])
    const indeg = Array(n).fill(0)
    for (const [c, p] of pre) { adj[p].push(c); indeg[c]++ }
    const nodes = Array.from({ length: n }, (_, i) => i)
    const edges = pre.map(([c, p]) => [p, c] as [number, number])
    const tones: Record<string, Tone> = {}
    const et: Record<string, Tone> = {}
    let q = nodes.filter((c) => indeg[c] === 0)
    const order: number[] = []
    const snap = (note: string, line: number) => push({ note, line, graphs: [{ nodes, edges, directed: true, tones, edgeTones: et, badges: Object.fromEntries(nodes.map((i) => [i, `in ${indeg[i]}`])) }], aux: [{ kind: 'list', label: 'q', items: q.map(String) }, { kind: 'list', label: 'order', items: order.map(String) }] })
    q.forEach((c) => (tones[c] = 'compare'))
    snap(`Start with the courses that have no prerequisites: ${q.join(', ') || 'none'}.`, 9)
    while (q.length) {
      const c = q.shift()!
      order.push(c); tones[c] = 'found'
      snap(`Take course ${c} (#${order.length} in the order).`, 13)
      for (const nx of adj[c]) {
        indeg[nx]--; et[`${c}-${nx}`] = 'muted'
        if (indeg[nx] === 0) { q.push(nx); tones[nx] = 'compare'; snap(`${nx} is unlocked.`, 17) }
      }
    }
    const ok = order.length === n
    if (!ok) nodes.forEach((i) => { if (tones[i] !== 'found') tones[i] = 'bad' })
    snap(ok ? `Order: [${order.join(', ')}].` : 'A cycle blocks the remaining courses: return [].', 18)
    frames[frames.length - 1].vars = { result: ok ? `[${order.join(', ')}]` : '[]' }
    return frames
  },
}
