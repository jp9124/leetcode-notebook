import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { callStack, parseTree } from '../viz/tree'

export const maxPathSum: Problem = {
  id: 124,
  slug: 'binary-tree-maximum-path-sum',
  title: 'Binary Tree Maximum Path Sum',
  difficulty: 'Hard',
  category: 'Tree',
  prompt: 'A path is any sequence of nodes connected by edges, with each node used at most once. It doesn\'t have to pass through the root. Return the largest possible sum of the values along a path.',
  intuition: 'Every path has one highest node, its "peak", where it can bend and use both children. So at each node, ask two different questions. (1) Best path that peaks here = val + best gain from the left + best gain from the right; use it to update the global answer. (2) Best gain this node can offer its parent = val + the better of its two sides, because a path heading up to the parent can\'t bend. Negative gains are clamped to 0, meaning "don\'t take that side".',
  steps: [
    '`gain(node)` returns the best downward path sum that starts at node (at least the node itself).',
    'left = max(gain(left), 0) and right = max(gain(right), 0): ignore branches that would lower the sum.',
    'A path bending at this node sums to node.val + left + right. Update `best` with it.',
    'Return node.val + max(left, right) to the parent.',
  ],
  time: 'O(n)',
  space: 'O(h)',
  concepts: ['dfs-recursion', 'dynamic-programming', 'min-max'],
  pitfalls: [
    'Initialise best to −∞, not 0. With all-negative values, the answer is the largest single node.',
    'What you return to the parent is not what you compare with best. Mixing those two up is the classic bug.',
  ],
  code: `def maxPathSum(root):
    best = float('-inf')
    def gain(node):
        nonlocal best
        if not node:
            return 0
        left = max(gain(node.left), 0)
        right = max(gain(node.right), 0)
        best = max(best, node.val + left + right)
        return node.val + max(left, right)
    gain(root)
    return best`,
  examples: [
    { label: 'Classic', input: { root: [-10, 9, 20, null, null, 15, 7] } },
    { label: 'Skip a branch', input: { root: [5, 4, 8, 11, null, 13, 4, 7, -2] } },
    { label: 'Negatives', input: { root: [-3, -1, -2] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    const { frames, push } = recorder()
    const calls: string[] = []
    const tones: Record<number, Tone> = {}
    const badges: Record<number, string> = {}
    let best = -Infinity
    let bestPath: number[] = []
    const show = () => (best === -Infinity ? '-∞' : best)
    const snap = (note: string, line: number, hot?: 'push' | 'pop', vars: Record<string, any> = {}, extra: Record<number, Tone> = {}) =>
      push({ note, line, trees: [t.snap({ tones: { ...tones, ...extra }, badges })], aux: [callStack(calls, hot)], vars: { ...vars, best: show() } })

    const gain = (id: number | null): [number, number[]] => {
      calls.push(`gain(${t.val(id)})`)
      if (id === null) { snap('None contributes 0.', 6, 'push'); calls.pop(); return [0, []] }
      const n = t.nodes[id]
      const v = n.val as number
      tones[id] = 'active'
      snap(`At ${v}. Get the best gain from the left branch first.`, 7, 'push')
      tones[id] = 'compare'
      const [lg, lc] = gain(n.left)
      const left = Math.max(lg, 0)
      tones[id] = 'active'
      snap(lg < 0 ? `Left gain ${lg} is negative, so drop it: left = 0.` : `Left gain = ${left}.`, 7, 'pop', { left })
      tones[id] = 'compare'
      const [rg, rc] = gain(n.right)
      const right = Math.max(rg, 0)
      tones[id] = 'active'
      snap(rg < 0 ? `Right gain ${rg} is negative, so drop it: right = 0.` : `Right gain = ${right}.`, 8, 'pop', { left, right })
      const through = v + left + right
      const bendPath = [...(left > 0 ? lc : []), id, ...(right > 0 ? rc : [])]
      const pathTones = Object.fromEntries(bendPath.map((p) => [p, 'found' as Tone]))
      if (through > best) {
        best = through
        bestPath = bendPath
        snap(`A path peaking at ${v}: ${left} + ${v} + ${right} = ${through}. New best!`, 9, undefined, { left, right }, pathTones)
      } else snap(`A path peaking at ${v} sums to ${through}, which doesn't beat ${best}.`, 9, undefined, { left, right }, { ...pathTones, [id]: 'active' })
      const up = v + Math.max(left, right)
      badges[id] = `↑${up}`
      tones[id] = 'muted'
      snap(`Return ${v} + max(${left}, ${right}) = ${up} to the parent. Going up, a path can only use one side.`, 10, 'pop', { left, right })
      calls.pop()
      const chain = [id, ...(left >= right ? (left > 0 ? lc : []) : rc)]
      return [up, chain]
    }
    gain(t.root)
    push({ note: `Best path sum = ${best}.`, line: 12, trees: [t.snap({ tones: Object.fromEntries(bestPath.map((p) => [p, 'found' as Tone])), badges })], vars: { result: best } })
    return frames
  },
}
