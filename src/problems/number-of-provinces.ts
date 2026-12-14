import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { callStack } from '../viz/tree'

export const findCircleNum: Problem = {
  id: 547,
  slug: 'number-of-provinces',
  title: 'Number of Provinces',
  difficulty: 'Medium',
  category: 'Graphs - DFS',
  prompt: '`isConnected[i][j] = 1` means cities i and j are directly connected. A province is a group of cities connected directly or indirectly. Return the number of provinces.',
  intuition: 'This counts connected components in a graph given as an adjacency matrix. Scan the cities. Each one that hasn\'t been seen yet starts a new province, and a DFS from it marks every city it can reach, so none of those starts another province.',
  steps: ['For each city i that isn\'t seen yet: provinces += 1, mark it, and DFS from it.', 'The DFS visits every j with isConnected[i][j] = 1 that isn\'t seen yet.', 'Return the count.'],
  time: 'O(n²): the matrix is read once',
  space: 'O(n)',
  concepts: ['graph', 'dfs-recursion', 'union-find'],
  pitfalls: ['The input is an n × n matrix, not an edge list. Row i lists i\'s neighbours.', 'Union-find gives the same answer: start with n components and subtract one for each successful union.'],
  code: `def findCircleNum(isConnected):
    n = len(isConnected)
    seen = [False] * n
    def dfs(i):
        for j in range(n):
            if isConnected[i][j] and not seen[j]:
                seen[j] = True
                dfs(j)
    provinces = 0
    for i in range(n):
        if not seen[i]:                # a city no earlier province reached
            seen[i] = True
            dfs(i)
            provinces += 1
    return provinces`,
  examples: [
    { label: 'Two provinces', input: { isConnected: [[1, 1, 0], [1, 1, 0], [0, 0, 1]] } },
    { label: 'Chain + loner', input: { isConnected: [[1, 0, 0, 1, 0], [0, 1, 1, 0, 0], [0, 1, 1, 0, 0], [1, 0, 0, 1, 0], [0, 0, 0, 0, 1]] } },
  ],
  visualize(input) {
    const m = input?.isConnected
    if (!Array.isArray(m) || m.length < 1 || m.length > 8 || !m.every((r) => Array.isArray(r) && r.length === m.length && r.every((x: unknown) => x === 0 || x === 1)))
      throw new Error('"isConnected" must be an n × n matrix of 0s and 1s, with n up to 8')
    const n = m.length
    const { frames, push } = recorder()
    const edges: [number, number][] = []
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (m[i][j] || m[j][i]) edges.push([i, j])
    const seen = new Array(n).fill(false)
    const badges: Record<string, string> = {}
    const calls: string[] = []
    let provinces = 0
    const snap = (note: string, line: number, cur: number, h?: 'push' | 'pop') => push({ note, line, graphs: [{ nodes: [...Array(n).keys()], edges, badges: { ...badges }, tones: { ...Object.fromEntries(seen.map((s, i) => [String(i), s ? 'found' : 'muted'])), [String(cur)]: 'active' } as Record<string, Tone> }], aux: [callStack(calls, h)], vars: { provinces } })
    const dfs = (i: number) => {
      calls.push(`dfs(${i})`)
      for (let j = 0; j < n; j++) if (m[i][j] && !seen[j]) {
        seen[j] = true; badges[String(j)] = `P${provinces + 1}`
        snap(`City ${j} is connected to ${i}, so it belongs to province ${provinces + 1}.`, 7, j, 'push')
        dfs(j)
      }
      calls.pop()
    }
    for (let i = 0; i < n; i++) if (!seen[i]) {
      seen[i] = true; badges[String(i)] = `P${provinces + 1}`
      snap(`City ${i} hasn't been reached, so it starts province ${provinces + 1}.`, 12, i)
      dfs(i)
      provinces++
      snap(`Province ${provinces} is complete.`, 14, i)
    }
    frames[frames.length - 1].vars = { result: provinces }
    return frames
  },
}
