import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { DecisionTree, treeTones } from '../viz/trie'

export const combine: Problem = {
  id: 77,
  slug: 'combinations',
  title: 'Combinations',
  difficulty: 'Medium',
  category: 'Backtracking',
  prompt: 'Given n and k, return all combinations of k numbers chosen from 1 … n.',
  intuition: 'Build each combination in increasing order, so every set comes out exactly once. At each level, pick the next number from start up to n, recurse with start = that number + 1, then undo the pick. When the path holds k numbers, record a copy.',
  steps: ['bt(start): if len(path) == k, record a copy of path.', 'Otherwise, for x from start to n: append x, recurse with bt(x + 1), then pop x.', 'Call bt(1).'],
  time: 'O(k · C(n, k))',
  space: 'O(k) recursion, not counting the output',
  concepts: ['backtracking'],
  pitfalls: ['Append path[:] (a copy). The list itself keeps changing after you record it.', 'Prune: stop the loop at n − (k − len(path)) + 1, because past that there aren\'t enough numbers left to finish.'],
  code: `def combine(n, k):
    res, path = [], []
    def bt(start):
        if len(path) == k:
            res.append(path[:])
            return
        for x in range(start, n + 1):
            path.append(x)
            bt(x + 1)
            path.pop()
    bt(1)
    return res`,
  examples: [{ label: 'n = 4, k = 2', input: { n: 4, k: 2 } }, { label: 'n = 4, k = 3', input: { n: 4, k: 3 } }, { label: 'n = 1, k = 1', input: { n: 1, k: 1 } }],
  visualize(input) {
    const n = integer(input, 'n', 1, 5)
    const k = integer(input, 'k', 1, n)
    const t = new DecisionTree('[]')
    const { frames, push } = recorder()
    const res: number[][] = []
    const path: number[] = []
    const nodePath: number[] = [0]
    const done: Record<number, Tone> = {}
    const snap = (note: string, line: number) => push({ note, line, tries: [t.snap('choices (each level picks a larger number)', treeTones(nodePath, done))], aux: [{ kind: 'list', label: 'path', items: path.map(String) }, { kind: 'list', label: 'res', items: res.map((r) => `[${r.join(',')}]`) }] })
    const bt = (start: number) => {
      if (path.length === k) { res.push([...path]); done[nodePath[nodePath.length - 1]] = 'found'; snap(`${k} numbers picked: record [${path.join(', ')}].`, 5); return }
      for (let x = start; x <= n; x++) {
        path.push(x)
        nodePath.push(t.branch(nodePath[nodePath.length - 1], String(x)))
        snap(`Pick ${x}. The next pick must be larger than ${x}.`, 8)
        bt(x + 1)
        nodePath.pop()
        path.pop()
      }
    }
    snap(`Choose ${k} of 1 … ${n}, always in increasing order.`, 11)
    bt(1)
    snap(`${res.length} combination${res.length === 1 ? '' : 's'}.`, 12)
    frames[frames.length - 1].vars = { result: JSON.stringify(res) }
    return frames
  },
}
