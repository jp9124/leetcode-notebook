import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { callStack, parseTree } from '../viz/tree'

export const invertTree: Problem = {
  id: 226,
  slug: 'invert-binary-tree',
  title: 'Invert Binary Tree',
  difficulty: 'Easy',
  category: 'Tree',
  prompt: 'Given the `root` of a binary tree, mirror it (swap every node\'s left and right children) and return the root.',
  intuition: 'Mirroring a tree means mirroring each node: swap its two children, then mirror each child\'s subtree. The order doesn\'t matter (swapping before or after recursing both work) as long as every node gets its swap.',
  steps: [
    'Base case: None → nothing to do.',
    'Swap root.left and root.right.',
    'Recursively invert both (already swapped) children.',
    'Return root.',
  ],
  time: 'O(n)',
  space: 'O(h) recursion depth',
  concepts: ['dfs-recursion', 'binary-tree'],
  pitfalls: [
    'Swapping with a temp variable in the wrong order can leave both children pointing at the same subtree. Python\'s tuple assignment `a, b = b, a` avoids that.',
    'Swapping only the values of the direct children is not enough. Whole subtrees have to move.',
  ],
  code: `def invertTree(root):
    if not root:
        return None
    root.left, root.right = root.right, root.left
    invertTree(root.left)
    invertTree(root.right)
    return root`,
  examples: [
    { label: 'Classic', input: { root: [4, 2, 7, 1, 3, 6, 9] } },
    { label: 'Uneven', input: { root: [1, 2, 3, 4, null, null, 5, null, 6] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15, true)
    const { frames, push } = recorder()
    const calls: string[] = []
    const tones: Record<number, Tone> = {}
    const snap = (note: string, line: number, hot?: 'push' | 'pop') => push({ note, line, trees: [t.snap({ tones })], aux: [callStack(calls, hot)] })

    const rec = (id: number | null) => {
      calls.push(`invert(${t.val(id)})`)
      if (id === null) { snap('None: nothing to swap.', 3, 'push'); calls.pop(); return }
      const n = t.nodes[id]
      tones[id] = 'active'
      snap(`Visit ${n.val}. Its children are ${t.val(n.left)} (left) and ${t.val(n.right)} (right).`, 2, 'push')
      ;[n.left, n.right] = [n.right, n.left]
      snap(`Swap! Now left = ${t.val(n.left)}, right = ${t.val(n.right)}. Whole subtrees move with them.`, 4)
      tones[id] = 'compare'
      rec(n.left)
      rec(n.right)
      tones[id] = 'found'
      snap(`The subtree under ${n.val} is fully mirrored.`, 7, 'pop')
      calls.pop()
    }
    rec(t.root)
    push({ note: 'Done: the whole tree is mirrored.', line: 7, trees: [t.snap({ tones })], aux: [callStack(calls)], vars: { result: 'root' } })
    return frames
  },
}
