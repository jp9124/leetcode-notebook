import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { callStack, parseTree } from '../viz/tree'

export const isBalanced: Problem = {
  id: 110,
  slug: 'balanced-binary-tree',
  title: 'Balanced Binary Tree',
  difficulty: 'Easy',
  category: 'Trees',
  prompt: 'A binary tree is height-balanced if, at every node, the heights of the two subtrees differ by at most 1. Decide whether the given tree is.',
  intuition: 'Checking each node by computing heights from scratch is O(n²). Instead, compute heights bottom-up once and use −1 as a signal that means "unbalanced somewhere below". As soon as any subtree reports −1, or the two heights differ by more than 1, pass −1 all the way up.',
  steps: ['height(None) = 0.', 'If either child returned −1, or |l − r| > 1, return −1.', 'Otherwise return 1 + max(l, r). The tree is balanced if the root\'s result isn\'t −1.'],
  time: 'O(n)',
  space: 'O(h)',
  concepts: ['dfs-recursion', 'binary-tree'],
  pitfalls: ['Checking only at the root is not enough. Every node must be balanced.'],
  code: `def isBalanced(root):
    def height(node):              # -1 means "unbalanced"
        if not node:
            return 0
        l = height(node.left)
        r = height(node.right)
        if l == -1 or r == -1 or abs(l - r) > 1:
            return -1
        return 1 + max(l, r)
    return height(root) != -1`,
  examples: [{ label: 'Balanced', input: { root: [3, 9, 20, null, null, 15, 7] } }, { label: 'Lopsided', input: { root: [1, 2, 2, 3, 3, null, null, 4, 4] } }, { label: 'Deep imbalance', input: { root: [1, 2, 3, 4, null, null, null, 5] } }],
  visualize(input) {
    const t = parseTree(input, 'root', 15, true)
    const { frames, push } = recorder()
    const calls: string[] = []
    const tones: Record<number, Tone> = {}
    const badges: Record<number, string> = {}
    const snap = (note: string, line: number, hot?: 'push' | 'pop') => push({ note, line, trees: [t.snap({ tones, badges })], aux: [callStack(calls, hot)] })
    const h = (id: number | null): number => {
      if (id === null) return 0
      calls.push(`height(${t.val(id)})`)
      tones[id] = 'compare'
      const n = t.nodes[id]
      const l = h(n.left), r = h(n.right)
      if (l === -1 || r === -1 || Math.abs(l - r) > 1) {
        tones[id] = 'bad'; badges[id] = '-1'
        snap(l === -1 || r === -1 ? `${n.val}: a subtree below is already unbalanced. Pass −1 up.` : `${n.val}: heights ${l} and ${r} differ by ${Math.abs(l - r)} > 1. Unbalanced!`, 8, 'push')
        calls.pop()
        return -1
      }
      tones[id] = 'found'; badges[id] = `h=${1 + Math.max(l, r)}`
      snap(`${n.val}: heights ${l} and ${r} are within 1 of each other. Return height ${1 + Math.max(l, r)}.`, 9, 'push')
      calls.pop()
      return 1 + Math.max(l, r)
    }
    const ok = h(t.root) !== -1
    snap(ok ? 'Every node is balanced.' : 'The tree is not balanced.', 10)
    frames[frames.length - 1].vars = { result: ok ? 'True' : 'False' }
    return frames
  },
}
