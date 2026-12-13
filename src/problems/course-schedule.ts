import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { edgeList } from '../viz/graph'

export const canFinish: Problem = {
  id: 207,
  slug: 'course-schedule',
  title: 'Course Schedule',
  difficulty: 'Medium',
  category: 'Graph',
  prompt: 'There are `numCourses` courses. `prerequisites[i] = [a, b]` means you must take b before a. Return `true` if it is possible to finish every course.',
  intuition: 'Prerequisites form a directed graph b → a. All the courses can be finished exactly when that graph has no cycle. Kahn\'s algorithm checks this: repeatedly take a course with no remaining prerequisites (indegree 0) and "complete" it, which lowers the indegree of the courses that depend on it. If some courses never reach indegree 0, they are stuck in a cycle.',
  steps: [
    'Build the adjacency list pre → course and count each course\'s indegree.',
    'Queue every course with indegree 0.',
    'Pop a course, count it as taken, and decrement each dependant\'s indegree. Queue any that hit 0.',
    'Possible iff every course was taken.',
  ],
  time: 'O(V + E)',
  space: 'O(V + E)',
  concepts: ['topological-sort', 'graph', 'bfs', 'deque'],
  pitfalls: ['Mind the edge direction: [a, b] means b → a.', 'The DFS alternative needs three states (unvisited / visiting / done) to tell a cycle apart from a node that was simply visited before.'],
  code: `from collections import deque

def canFinish(numCourses, prerequisites):
    adj = [[] for _ in range(numCourses)]
    indeg = [0] * numCourses
    for course, pre in prerequisites:
        adj[pre].append(course)
        indeg[course] += 1
    q = deque(c for c in range(numCourses) if indeg[c] == 0)
    taken = 0
    while q:
        c = q.popleft()
        taken += 1
        for nxt in adj[c]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                q.append(nxt)
    return taken == numCourses`,
  examples: [
    { label: 'Possible', input: { numCourses: 6, prerequisites: [[1, 0], [2, 0], [3, 1], [3, 2], [4, 3], [5, 4]] } },
    { label: 'Cycle', input: { numCourses: 4, prerequisites: [[1, 0], [2, 1], [3, 2], [1, 3]] } },
  ],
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
    let q: number[] = []
    let taken = 0
    const snap = (note: string, line: number, extraE: Record<string, Tone> = {}) =>
      push({
        note, line, vars: { taken },
        graphs: [{ label: 'prerequisite → course', nodes, edges, directed: true, tones, edgeTones: { ...et, ...extraE }, badges: Object.fromEntries(nodes.map((i) => [i, `in ${indeg[i]}`])) }],
        aux: [{ kind: 'list', label: 'q', items: q.map(String) }],
      })
    snap('Badges show each course\'s indegree: how many prerequisites are still unmet.', 8)
    q = nodes.filter((c) => indeg[c] === 0)
    q.forEach((c) => (tones[c] = 'compare'))
    snap(`Courses with no prerequisites can start right away: ${q.join(', ') || 'none'}.`, 9)
    while (q.length) {
      const c = q.shift()!
      taken++
      tones[c] = 'active'
      snap(`Take course ${c}. taken = ${taken}.`, 13)
      for (const nx of adj[c]) {
        indeg[nx]--
        et[`${c}-${nx}`] = 'muted'
        if (indeg[nx] === 0) { q.push(nx); tones[nx] = 'compare'; snap(`Course ${nx} has no unmet prerequisites left, so queue it.`, 17, { [`${c}-${nx}`]: 'found' }) }
        else snap(`Course ${nx} still needs ${indeg[nx]} more.`, 15, { [`${c}-${nx}`]: 'active' })
      }
      tones[c] = 'found'
    }
    const ok = taken === n
    nodes.forEach((i) => { if (tones[i] !== 'found') tones[i] = 'bad' })
    snap(ok ? 'Every course was taken.' : `Only ${taken} of ${n} courses were taken. The red ones are stuck in a cycle.`, 18)
    frames[frames.length - 1].vars = { result: ok ? 'True' : 'False' }
    return frames
  },
}
