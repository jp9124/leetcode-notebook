import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { callStack, parseTree } from '../viz/tree'

const fmt = (x: number) => (x === -Infinity ? '-∞' : x === Infinity ? '∞' : String(x))

export const isValidBST: Problem = {
  id: 98,
  slug: 'validate-binary-search-tree',
  title: 'Validate Binary Search Tree',
  difficulty: 'Medium',
  category: 'Tree',
  prompt: 'Given the `root` of a binary tree, decide whether it is a valid BST: every node\'s left subtree holds only smaller values, its right subtree only larger values, and both subtrees are BSTs too.',
  intuition: 'Comparing a node with its direct children is not enough. A value deep in the right subtree must still be larger than the root. So pass an allowed range (lo, hi) down the tree. Going left, the upper bound tightens to the parent\'s value; going right, the lower bound rises to it.',
  steps: [
    'Start with the range (−∞, ∞) at the root.',
    'Each node must satisfy lo < val < hi. If it doesn\'t, the tree is invalid.',
    'Recurse left with (lo, val) and right with (val, hi).',
    'An empty subtree is always valid.',
  ],
  time: 'O(n)',
  space: 'O(h) recursion depth',
  concepts: ['bst', 'dfs-recursion'],
  pitfalls: [
    'The classic trap: [5, 4, 6, null, null, 3, 7]. Every parent/child pair looks fine, but 3 sits in 5\'s right subtree. The "Trap" example shows the range check catching it.',
    'Use strict < (BSTs here hold no duplicates). An inorder traversal that checks the values strictly increase is an equally valid approach.',
  ],
  code: `def isValidBST(root):
    def valid(node, lo, hi):
        if not node:
            return True
        if not (lo < node.val < hi):
            return False
        return (valid(node.left, lo, node.val) and
                valid(node.right, node.val, hi))
    return valid(root, float('-inf'), float('inf'))`,
  examples: [
    { label: 'Valid', input: { root: [8, 4, 12, 2, 6, 10, 14] } },
    { label: 'Trap', input: { root: [5, 4, 6, null, null, 3, 7] } },
    { label: 'Obvious', input: { root: [5, 1, 4, null, null, 3, 6] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15, true)
    const { frames, push } = recorder()
    const calls: string[] = []
    const tones: Record<number, Tone> = {}
    const badges: Record<number, string> = {}
    const snap = (note: string, line: number, hot?: 'push' | 'pop', vars?: Record<string, any>) =>
      push({ note, line, trees: [t.snap({ tones, badges })], aux: [callStack(calls, hot)], vars })

    const rec = (id: number | null, lo: number, hi: number): boolean => {
      calls.push(`valid(${t.val(id)}, ${fmt(lo)}, ${fmt(hi)})`)
      if (id === null) { snap(`Empty subtree: valid.`, 4, 'push', { lo: fmt(lo), hi: fmt(hi) }); calls.pop(); return true }
      const n = t.nodes[id]
      const v = n.val as number
      badges[id] = `(${fmt(lo)}, ${fmt(hi)})`
      tones[id] = 'active'
      snap(`${v} must lie strictly inside (${fmt(lo)}, ${fmt(hi)}).`, 5, 'push', { lo: fmt(lo), hi: fmt(hi) })
      if (!(lo < v && v < hi)) {
        tones[id] = 'bad'
        snap(`${v} is outside (${fmt(lo)}, ${fmt(hi)}). It breaks the BST rule relative to an ancestor. Return False.`, 6, undefined, { lo: fmt(lo), hi: fmt(hi) })
        calls.pop()
        return false
      }
      tones[id] = 'compare'
      snap(`${v} fits ✓. The left subtree must stay below ${v}; the right must stay above ${v}.`, 7, undefined, { lo: fmt(lo), hi: fmt(hi) })
      const ok = rec(n.left, lo, v) && rec(n.right, v, hi)
      if (ok) tones[id] = 'found'
      snap(ok ? `Subtree rooted at ${v} is a valid BST.` : `Invalid below ${v}: pass False up.`, 8, 'pop')
      calls.pop()
      return ok
    }
    const ans = rec(t.root, -Infinity, Infinity)
    push({ note: ans ? 'Every node fit its range: valid BST.' : 'Not a valid BST.', line: 9, trees: [t.snap({ tones, badges })], aux: [callStack(calls)], vars: { result: ans ? 'True' : 'False' } })
    return frames
  },
}
