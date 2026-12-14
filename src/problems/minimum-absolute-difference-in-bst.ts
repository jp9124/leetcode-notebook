import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { parseTree } from '../viz/tree'

export const getMinimumDifference: Problem = {
  id: 530,
  slug: 'minimum-absolute-difference-in-bst',
  title: 'Minimum Absolute Difference in BST',
  difficulty: 'Easy',
  category: 'Binary Search Tree',
  prompt: 'Return the minimum absolute difference between the values of any two nodes in a BST.',
  intuition: 'An in-order traversal of a BST visits values in sorted order, and in a sorted list the closest pair is always next to each other. So walk in order, remembering the previous value, and take the minimum of current − previous. No pair of non-neighbours needs checking.',
  steps: ['In-order DFS with `prev` (initially None) and `best` = ∞.', 'At each node: if prev isn\'t None, best = min(best, val − prev). Then prev = val.', 'Return best.'],
  time: 'O(n)',
  space: 'O(h)',
  concepts: ['bst', 'dfs-recursion'],
  pitfalls: ['A parent–child comparison misses pairs like a root and its in-order successor deep in the right subtree.', 'prev starts as None, not 0, because 0 could be a real value.'],
  code: `def getMinimumDifference(root):
    best, prev = float('inf'), None
    def inorder(node):
        nonlocal best, prev
        if not node:
            return
        inorder(node.left)
        if prev is not None:           # in-order visits values in sorted order
            best = min(best, node.val - prev)
        prev = node.val
        inorder(node.right)
    inorder(root)
    return best`,
  examples: [
    { label: 'Small', input: { root: [4, 2, 6, 1, 3] } },
    { label: 'Far apart in the tree', input: { root: [1, 0, 48, null, null, 12, 49] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    const { frames, push } = recorder()
    const order = t.inorder()
    let best = Infinity
    const seen: number[] = []
    const done: Record<number, Tone> = {}
    order.forEach((id, k) => {
      const val = t.nodes[id].val as number
      seen.push(val)
      if (k > 0) {
        const prevVal = t.nodes[order[k - 1]].val as number
        const d = val - prevVal
        const better = d < best
        best = Math.min(best, d)
        push({ note: `In order: ${prevVal} → ${val}, a difference of ${d}${better ? '. New best.' : '.'}`, line: 9, trees: [t.snap({ tones: { ...done, [order[k - 1]]: 'compare', [id]: 'active' } })], aux: [{ kind: 'row', label: 'in-order values', values: [...seen], hot: k }], vars: { best } })
      } else push({ note: `The first in-order value is ${val}. There's nothing to compare with yet.`, line: 10, trees: [t.snap({ tones: { [id]: 'active' } })], aux: [{ kind: 'row', label: 'in-order values', values: [...seen], hot: 0 }] })
      done[id] = 'muted'
    })
    push({ note: `The smallest gap between neighbours is ${best === Infinity ? '∞' : best}.`, line: 13, trees: [t.snap({})], vars: { result: best === Infinity ? 'inf' : best } })
    return frames
  },
}
