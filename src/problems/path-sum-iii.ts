import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { callStack, parseTree } from '../viz/tree'

export const pathSum3: Problem = {
  id: 437,
  slug: 'path-sum-iii',
  title: 'Path Sum III',
  difficulty: 'Medium',
  category: 'Binary Tree - DFS',
  prompt: 'Count the downward paths (from any node to any node below it, possibly the same node) whose values add up to `targetSum`.',
  intuition: 'This is Subarray Sum Equals K on root-to-node paths. Keep a running total from the root, and count every earlier total along the current path. A path ending at this node sums to target exactly when some ancestor\'s running total equals total − target. On the way back up, remove the node\'s total so it doesn\'t leak into a sibling branch.',
  steps: ['prefix = {0: 1}, the empty path.', 'At each node: total += val, and count += prefix[total − target].', 'Add total to prefix and recurse into both children.', 'Remove total from prefix before returning (backtrack).'],
  time: 'O(n)',
  space: 'O(h) for recursion plus the prefix map',
  concepts: ['prefix-suffix', 'hash-map', 'dfs-recursion', 'backtracking'],
  pitfalls: ['Forgetting to decrement `prefix[total]` counts paths that jump between different branches.', 'Values can be negative, so you can\'t stop early when the total passes the target.'],
  code: `from collections import defaultdict

def pathSum(root, targetSum):
    prefix = defaultdict(int)
    prefix[0] = 1                      # the empty prefix
    def dfs(node, total):
        if not node:
            return 0
        total += node.val
        count = prefix[total - targetSum]  # paths ending here
        prefix[total] += 1
        count += dfs(node.left, total) + dfs(node.right, total)
        prefix[total] -= 1             # leaving this path
        return count
    return dfs(root, 0)`,
  examples: [
    { label: 'Classic', input: { root: [10, 5, -3, 3, 2, null, 11, 3, -2, null, 1], targetSum: 8 } },
    { label: 'Small', input: { root: [1, -2, -3, 1, 3, -2, null, -1], targetSum: -1 } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    const target = integer(input, 'targetSum', -1000, 1000)
    const { frames, push } = recorder()
    const prefix = new Map<number, number>([[0, 1]])
    const tones: Record<number, Tone> = {}, badges: Record<number, string> = {}
    const calls: string[] = []
    let found = 0
    const snap = (note: string, line: number, hot?: string, h?: 'push' | 'pop') => push({ note, line, trees: [t.snap({ tones: { ...tones }, badges: { ...badges } })], aux: [{ kind: 'map', label: 'prefix totals on this path', entries: [...prefix].filter(([, c]) => c > 0).map(([k, c]) => [String(k), c]), hot }, callStack(calls, h)], vars: { target, paths: found } })
    const dfs = (id: number | null, total: number) => {
      if (id === null) return
      const v = t.nodes[id].val as number
      total += v
      calls.push(`dfs(${v})`)
      badges[id] = `Σ${total}`
      const hits = prefix.get(total - target) ?? 0
      found += hits
      tones[id] = hits ? 'found' : 'active'
      snap(hits ? `Running total ${total}. ${total} − ${target} = ${total - target} appears ${hits}× above, so ${hits} path${hits > 1 ? 's' : ''} end here.` : `Running total ${total}. No earlier total equals ${total - target}.`, 10, String(total - target), 'push')
      prefix.set(total, (prefix.get(total) ?? 0) + 1)
      if (!hits) tones[id] = 'compare'
      dfs(t.nodes[id].left, total)
      dfs(t.nodes[id].right, total)
      prefix.set(total, prefix.get(total)! - 1)
      if (!hits) tones[id] = 'muted'
      calls.pop()
      snap(`Leave ${v}: remove total ${total} so sibling branches can't use it.`, 13, String(total), 'pop')
    }
    dfs(t.root, 0)
    snap(`${found} path${found === 1 ? '' : 's'} sum to ${target}.`, 15)
    frames[frames.length - 1].vars = { result: found }
    return frames
  },
}
