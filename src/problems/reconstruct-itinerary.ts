import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { callStack } from '../viz/tree'

export const findItinerary: Problem = {
  id: 332,
  slug: 'reconstruct-itinerary',
  title: 'Reconstruct Itinerary',
  difficulty: 'Hard',
  category: 'Advanced Graphs',
  prompt: 'Given airline tickets `[from, to]`, rebuild the itinerary that starts at "JFK" and uses every ticket exactly once. If several are valid, return the one that comes first in lexical order.',
  intuition: 'Using every edge exactly once is an Eulerian path, and Hierholzer\'s algorithm finds one. Always take the smallest remaining ticket out of the current airport. When you get stuck (no tickets left), that airport must be the end of the remaining route, so add it to the route at that moment. The route comes out backwards, so reverse it at the end. A dead-end side trip taken too early just finishes earlier and therefore lands later in the final order, which is the fix you need.',
  steps: ['Build the adjacency lists sorted in reverse, so that pop() gives the smallest destination.', 'visit(a): while a has tickets, pop the smallest and visit it.', 'When a has none left, append a to the route.', 'Reverse the route.'],
  time: 'O(E log E)',
  space: 'O(E)',
  concepts: ['euler-path', 'graph', 'dfs-recursion'],
  pitfalls: ['Plain greedy DFS (always take the smallest ticket and add the airport when you arrive) fails when the smallest choice is a dead end.', 'Each ticket is used once, so pop it from the list. Don\'t just mark the airport as visited.'],
  code: `from collections import defaultdict

def findItinerary(tickets):
    adj = defaultdict(list)
    for src, dst in sorted(tickets, reverse=True):
        adj[src].append(dst)           # reversed, so pop() gives the smallest
    route = []
    def visit(a):
        while adj[a]:
            visit(adj[a].pop())
        route.append(a)                # stuck: a ends what is left
    visit('JFK')
    return route[::-1]`,
  examples: [
    { label: 'Dead end first', input: { tickets: [['JFK', 'KUL'], ['JFK', 'NRT'], ['NRT', 'JFK']] } },
    { label: 'Classic', input: { tickets: [['JFK', 'SFO'], ['JFK', 'ATL'], ['SFO', 'ATL'], ['ATL', 'JFK'], ['ATL', 'SFO']] } },
  ],
  visualize(input) {
    const t = input?.tickets
    if (!Array.isArray(t) || t.length < 1 || t.length > 10 || !t.every((x) => Array.isArray(x) && x.length === 2 && x.every((a: unknown) => typeof a === 'string' && /^[A-Z]{3}$/.test(a))))
      throw new Error('"tickets" must be 1–10 pairs of 3-letter airport codes')
    const tickets = t as [string, string][]
    const adj: Record<string, string[]> = {}
    for (const [s, d] of [...tickets].sort((a, b) => (a[0] + a[1] < b[0] + b[1] ? 1 : -1))) (adj[s] ??= []).push(d)
    const nodes = [...new Set(tickets.flat())]
    if (!nodes.includes('JFK')) throw new Error('some ticket must involve JFK')
    const edges = tickets.map(([a, b]) => [a, b] as [string, string])
    const et: Record<string, Tone> = {}
    const route: string[] = []
    const stack: string[] = []
    const { frames, push } = recorder()
    const snap = (note: string, line: number, at?: string) => push({ note, line, graphs: [{ nodes, edges, directed: true, edgeTones: et, tones: at ? { [at]: 'active' } : {}, badges: Object.fromEntries(nodes.map((a) => [a, `${(adj[a] ?? []).length} left`])) }], aux: [callStack(stack.map((a) => `visit(${a})`), undefined), { kind: 'list', label: 'route (built backwards)', items: [...route] }] })
    snap('Sort the tickets so that each airport pops its smallest destination first.', 6)
    const visit = (a: string) => {
      stack.push(a)
      snap(`At ${a}.`, 8, a)
      while ((adj[a] ?? []).length) {
        const b = adj[a].pop()!
        et[`${a}-${b}`] = 'muted'
        snap(`Use ticket ${a}→${b} (the smallest left at ${a}).`, 10, a)
        visit(b)
      }
      route.push(a)
      snap(`${a} has no tickets left: append it to the route.`, 11, a)
      stack.pop()
    }
    visit('JFK')
    const ans = [...route].reverse()
    snap(ans.length === tickets.length + 1 ? `Reverse: ${ans.join(' → ')}.` : 'Some tickets could not be used from JFK.', 13)
    frames[frames.length - 1].vars = { result: JSON.stringify(ans) }
    return frames
  },
}
