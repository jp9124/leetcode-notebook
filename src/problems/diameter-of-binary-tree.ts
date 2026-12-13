import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { callStack, parseTree } from '../viz/tree'

export const diameterOfBinaryTree: Problem = {
  id: 543,
  slug: 'diameter-of-binary-tree',
  title: 'Diameter of Binary Tree',
  difficulty: 'Easy',
  category: 'Trees',
  prompt: 'Return the length, in edges, of the longest path between any two nodes of a binary tree. The path doesn\'t have to pass through the root.',
  intuition: 'Every path has a highest node, where it bends. A path bending at a node is as long as (height of the left subtree) + (height of the right subtree). So compute heights bottom-up and, at every node, check whether l + r beats the best so far. One DFS answers both questions.',
  steps: ['height(None) = 0.', 'At each node: l, r = the children\'s heights; best = max(best, l + r).', 'Return 1 + max(l, r) to the parent.'],
  time: 'O(n)',
  space: 'O(h)',
  concepts: ['dfs-recursion', 'binary-tree'],
  pitfalls: ['The longest path can sit entirely inside one subtree. That is why you check every node, not only the root.'],
  code: `def diameterOfBinaryTree(root):
    best = 0
    def height(node):
        nonlocal best
        if not node:
            return 0
        l, r = height(node.left), height(node.right)
        best = max(best, l + r)      # longest path bending here (in edges)
        return 1 + max(l, r)
    height(root)
    return best`,
  examples: [{ label: 'Classic', input: { root: [1, 2, 3, 4, 5] } }, { label: 'Off-root', input: { root: [1, 2, null, 3, 4, 5, null, null, 6, 7, null, null, 8] } }],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    const { frames, push } = recorder()
    const calls: string[] = []
    const tones: Record<number, Tone> = {}
    const badges: Record<number, string> = {}
    let best = 0
    const snap = (note: string, line: number, hot?: 'push' | 'pop', extra: Record<number, Tone> = {}) => push({ note, line, trees: [t.snap({ tones: { ...tones, ...extra }, badges })], aux: [callStack(calls, hot)], vars: { best } })
    const h = (id: number | null): number => {
      if (id === null) return 0
      calls.push(`height(${t.val(id)})`)
      tones[id] = 'compare'
      const n = t.nodes[id]
      const l = h(n.left), r = h(n.right)
      const nb = Math.max(best, l + r)
      tones[id] = 'active'
      snap(`${n.val}: left height ${l}, right height ${r}. A path bending here has ${l} + ${r} = ${l + r} edges${l + r > best ? ', a new best!' : '.'}`, 8, 'push')
      best = nb
      tones[id] = 'muted'
      badges[id] = `h=${1 + Math.max(l, r)}`
      calls.pop()
      return 1 + Math.max(l, r)
    }
    snap('Compute heights bottom-up (postorder).', 10)
    h(t.root)
    snap(`Diameter = ${best} edges.`, 11)
    frames[frames.length - 1].vars = { result: best }
    return frames
  },
}
