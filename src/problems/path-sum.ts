import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { callStack, parseTree } from '../viz/tree'

export const hasPathSum: Problem = {
  id: 112,
  slug: 'path-sum',
  title: 'Path Sum',
  difficulty: 'Easy',
  category: 'Binary Tree General',
  prompt: 'Return whether the tree has a root-to-leaf path whose values add up to `targetSum`.',
  intuition: 'Subtract each node\'s value from the target on the way down, so a child is asked a smaller version of the same question. A path counts only if it ends at a leaf, so the check happens at the leaves: does the leaf\'s value equal what is left of the target? The `or` stops as soon as one path works.',
  steps: ['Empty tree: False.', 'Leaf: return val == remaining target.', 'Otherwise recurse into both children with target − val, and return True if either does.'],
  time: 'O(n)',
  space: 'O(h)',
  concepts: ['binary-tree', 'dfs-recursion'],
  pitfalls: ['Test at leaves, not at None. With [1, 2] and target 1, the empty right child of 1 is not a leaf path.', 'Values can be negative, so you can\'t prune when the running sum overshoots.'],
  code: `def hasPathSum(root, targetSum):
    if not root:
        return False
    if not root.left and not root.right:   # a leaf: does the path end on target?
        return root.val == targetSum
    rest = targetSum - root.val
    return hasPathSum(root.left, rest) or hasPathSum(root.right, rest)`,
  examples: [
    { label: 'Found', input: { root: [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1], targetSum: 22 } },
    { label: 'Missing', input: { root: [1, 2, 3], targetSum: 5 } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15, true)
    const target = integer(input, 'targetSum', -1000, 1000)
    const { frames, push } = recorder()
    const tones: Record<number, Tone> = {}
    const calls: string[] = []
    const go = (id: number | null, rem: number): boolean => {
      if (id === null) return false
      const n = t.nodes[id]
      const val = n.val as number
      calls.push(`(${n.val}, ${rem})`)
      if (n.left === null && n.right === null) {
        const ok = val === rem
        tones[id] = ok ? 'found' : 'bad'
        push({ note: ok ? `Leaf ${n.val} equals the remaining ${rem}. Found a path.` : `Leaf ${n.val} ≠ remaining ${rem}. Dead end.`, line: 5, trees: [t.snap({ tones: { ...tones } })], aux: [callStack(calls)], vars: { remaining: rem } })
        calls.pop()
        return ok
      }
      tones[id] = 'compare'
      push({ note: `At ${n.val}: ${rem} − ${val} = ${rem - val} remains for the rest of the path.`, line: 7, trees: [t.snap({ tones: { ...tones, [id]: 'active' } })], aux: [callStack(calls, 'push')], vars: { remaining: rem - val } })
      const ok = go(n.left, rem - val) || go(n.right, rem - val)
      if (!ok) tones[id] = 'muted'
      calls.pop()
      return ok
    }
    const res = go(t.root, target)
    push({ note: res ? `A root-to-leaf path sums to ${target}.` : `No root-to-leaf path sums to ${target}.`, line: 7, trees: [t.snap({ tones: { ...tones } })], vars: { result: res ? 'True' : 'False' } })
    return frames
  },
}
