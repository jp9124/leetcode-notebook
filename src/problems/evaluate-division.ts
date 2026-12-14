import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const calcEquation: Problem = {
  id: 399,
  slug: 'evaluate-division',
  title: 'Evaluate Division',
  difficulty: 'Medium',
  category: 'Graphs - DFS',
  prompt: 'You\'re given equations like `a / b = 2.0`. Answer each query `x / y` using them, or return −1.0 if it can\'t be determined.',
  intuition: 'Turn the equations into a weighted graph: a / b = v gives an edge a → b with weight v and an edge b → a with weight 1/v. Then a / c is the product of the weights along any path from a to c, because a/b × b/c = a/c. Each query is a DFS that multiplies weights along the way.',
  steps: ['Build the graph with both directions for every equation.', 'For a query (x, y): if either variable is unknown, the answer is −1.', 'DFS from x, multiplying edge weights. Reaching y gives the product. A dead end gives −1.'],
  time: 'O(Q × (V + E))',
  space: 'O(V + E)',
  concepts: ['graph', 'dfs-recursion', 'hash-map'],
  pitfalls: ['x / x is 1.0 only if x appears in some equation. An unknown variable gives −1, even divided by itself.', 'Keep a fresh `seen` set for each query, or cycles will loop forever.'],
  code: `from collections import defaultdict

def calcEquation(equations, values, queries):
    graph = defaultdict(dict)
    for (a, b), v in zip(equations, values):
        graph[a][b] = v                # a / b = v
        graph[b][a] = 1 / v
    def dfs(cur, target, seen):        # product of edge weights along a path
        if cur == target:
            return 1.0
        seen.add(cur)
        for nxt, w in graph[cur].items():
            if nxt not in seen:
                r = dfs(nxt, target, seen)
                if r != -1:
                    return w * r
        return -1.0
    return [dfs(a, b, set()) if a in graph and b in graph else -1.0 for a, b in queries]`,
  examples: [
    { label: 'Classic', input: { equations: [['a', 'b'], ['b', 'c']], values: [2.0, 3.0], queries: [['a', 'c'], ['b', 'a'], ['a', 'e'], ['a', 'a'], ['x', 'x']] } },
    { label: 'Longer chain', input: { equations: [['a', 'b'], ['b', 'c'], ['bc', 'cd']], values: [1.5, 2.5, 5.0], queries: [['a', 'c'], ['c', 'b'], ['bc', 'cd'], ['cd', 'bc']] } },
  ],
  visualize(input) {
    const eq = input?.equations, vals = input?.values, qs = input?.queries
    const pair = (p: unknown) => Array.isArray(p) && p.length === 2 && p.every((s) => typeof s === 'string' && /^[a-z]{1,4}$/.test(s))
    if (!Array.isArray(eq) || eq.length < 1 || eq.length > 6 || !eq.every(pair)) throw new Error('"equations" must be 1–6 pairs of short lowercase names')
    if (!Array.isArray(vals) || vals.length !== eq.length || !vals.every((v) => typeof v === 'number' && v > 0)) throw new Error('"values" must be one positive number per equation')
    if (!Array.isArray(qs) || qs.length < 1 || qs.length > 6 || !qs.every(pair)) throw new Error('"queries" must be 1–6 pairs of short lowercase names')
    const { frames, push } = recorder()
    const graph = new Map<string, Map<string, number>>()
    const add = (a: string, b: string, w: number) => { if (!graph.has(a)) graph.set(a, new Map()); graph.get(a)!.set(b, w) }
    eq.forEach(([a, b]: string[], i: number) => { add(a, b, vals[i]); add(b, a, 1 / vals[i]) })
    const nodes = [...graph.keys()]
    const edges = eq.map(([a, b]: string[]) => [a, b] as [string, string])
    const weights = Object.fromEntries(eq.map(([a, b]: string[], i: number) => [`${a}-${b}`, `÷ ${vals[i]}`]))
    const fmt = (x: number) => String(+x.toFixed(5))
    const out: number[] = []
    const g = (tones: Record<string, Tone> = {}, et: Record<string, Tone> = {}) => ({ nodes, edges, directed: true, weights, tones, edgeTones: et })
    push({ note: 'Each equation a / b = v becomes an edge a → b with weight v (and b → a with weight 1/v).', line: 7, graphs: [g()] })
    for (const [x, y] of qs as string[][]) {
      if (!graph.has(x) || !graph.has(y)) {
        out.push(-1)
        push({ note: `${x} / ${y}: ${!graph.has(x) ? x : y} never appears in an equation, so the answer is −1.`, line: 18, graphs: [g()], aux: [{ kind: 'row', label: 'answers', values: out.map(fmt) }] })
        continue
      }
      const seen = new Set<string>(), path: string[] = []
      const dfs = (cur: string): number => {
        path.push(cur)
        if (cur === y) return 1
        seen.add(cur)
        for (const [nxt, w] of graph.get(cur)!) if (!seen.has(nxt)) { const r = dfs(nxt); if (r !== -1) return w * r }
        path.pop()
        return -1
      }
      const r = dfs(x)
      out.push(r)
      const tones = Object.fromEntries(path.map((v) => [v, 'found'])) as Record<string, Tone>
      const et: Record<string, Tone> = {}
      for (let i = 0; i + 1 < path.length; i++) { et[`${path[i]}-${path[i + 1]}`] = 'found'; et[`${path[i + 1]}-${path[i]}`] = 'found' }
      push({ note: r === -1 ? `${x} / ${y}: no path connects them, so −1.` : path.length === 1 ? `${x} / ${x} = 1, because ${x} is a known variable.` : `${x} / ${y}: multiply along ${path.join(' → ')} = ${fmt(r)}.`, line: r === -1 ? 17 : path.length === 1 ? 10 : 16, graphs: [g({ ...tones, [x]: 'active' }, et)], aux: [{ kind: 'row', label: 'answers', values: out.map(fmt) }] })
    }
    frames[frames.length - 1].vars = { result: JSON.stringify(out) }
    return frames
  },
}
