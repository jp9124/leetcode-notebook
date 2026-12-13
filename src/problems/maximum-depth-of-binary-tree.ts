import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { callStack, parseTree } from '../viz/tree'

export const maxDepth: Problem = {
  id: 104,
  slug: 'maximum-depth-of-binary-tree',
  title: 'Maximum Depth of Binary Tree',
  difficulty: 'Easy',
  category: 'Tree',
  prompt: 'Given the `root` of a binary tree, return its maximum depth: the number of nodes on the longest path from the root down to a leaf.',
  intuition: 'The depth of a tree is 1 (for the root) plus the deeper of its two subtrees. An empty tree has depth 0. That sentence is already the code: a postorder DFS where each node waits for its children\'s answers and then adds one.',
  steps: [
    'Base case: an empty node (None) has depth 0.',
    'Recursively get the depth of the left and the right subtree.',
    'Return 1 + the larger of the two.',
  ],
  time: 'O(n): every node visited once',
  space: 'O(h) for the call stack: O(log n) if balanced, O(n) if skewed',
  concepts: ['dfs-recursion', 'binary-tree', 'min-max'],
  pitfalls: [
    'Depth here counts nodes, not edges. A single node has depth 1.',
    'A BFS that counts levels is an equally valid answer, and avoids deep recursion on skewed trees.',
  ],
  code: `def maxDepth(root):
    if not root:
        return 0
    left = maxDepth(root.left)
    right = maxDepth(root.right)
    return 1 + max(left, right)`,
  examples: [
    { label: 'Classic', input: { root: [3, 9, 20, null, null, 15, 7] } },
    { label: 'Lopsided', input: { root: [1, 2, 3, 4, null, null, null, 5, 6, null, 7] } },
    { label: 'Full', input: { root: [1, 2, 3, 4, 5, 6, 7] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15, true)
    const { frames, push } = recorder()
    const calls: string[] = []
    const tones: Record<number, Tone> = {}
    const badges: Record<number, string> = {}
    const snap = (note: string, line: number, hot?: 'push' | 'pop', vars?: Record<string, number>) =>
      push({ note, line, trees: [t.snap({ tones, badges })], aux: [callStack(calls, hot)], vars })

    const rec = (id: number | null, from?: string): number => {
      calls.push(`maxDepth(${t.val(id)})`)
      if (id === null) {
        snap(`${from ?? 'The tree'} is empty (None), so its depth is 0.`, 3, 'push')
        calls.pop()
        return 0
      }
      const { val, left: l, right: r } = t.nodes[id]
      tones[id] = 'active'
      snap(`Visit ${val}. Ask its left subtree for a depth first.`, 4, 'push')
      tones[id] = 'compare'
      const left = rec(l, `${val}'s left child`)
      tones[id] = 'active'
      snap(`Back at ${val}: left depth = ${left}. Now ask the right subtree.`, 5, 'pop', { left })
      tones[id] = 'compare'
      const right = rec(r, `${val}'s right child`)
      tones[id] = 'found'
      const d = 1 + Math.max(left, right)
      badges[id] = `depth ${d}`
      snap(`${val} returns 1 + max(${left}, ${right}) = ${d}.`, 6, 'pop', { left, right })
      calls.pop()
      return d
    }
    const ans = rec(t.root)
    push({ note: `Maximum depth = ${ans}.`, line: 6, trees: [t.snap({ tones, badges })], aux: [callStack(calls)], vars: { result: ans } })
    return frames
  },
}
