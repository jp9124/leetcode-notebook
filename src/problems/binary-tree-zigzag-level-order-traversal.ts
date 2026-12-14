import type { Problem } from '../types'
import { recorder } from '../viz/helpers'
import { parseTree } from '../viz/tree'

export const zigzagLevelOrder: Problem = {
  id: 103,
  slug: 'binary-tree-zigzag-level-order-traversal',
  title: 'Binary Tree Zigzag Level Order Traversal',
  difficulty: 'Medium',
  category: 'Binary Tree BFS',
  prompt: 'Return the level-order traversal of a binary tree, alternating direction each level: left to right, then right to left, and so on.',
  intuition: 'Do an ordinary level-by-level BFS, but reverse every other level\'s values before recording them. The traversal itself never changes direction, only the output does, which is much simpler than trying to walk the tree in zigzag order.',
  steps: ['level = [root] (or [] for an empty tree), ltr = True.', 'Record the level\'s values, reversed if not ltr. Flip ltr.', 'Move to the children of the whole level.'],
  time: 'O(n)',
  space: 'O(width)',
  concepts: ['bfs', 'binary-tree', 'deque'],
  pitfalls: ['Don\'t change the order you visit children in. Reversing the visit order breaks the levels below.', 'A deque that appends to the left or right per level avoids the reverse.'],
  code: `def zigzagLevelOrder(root):
    out, level, ltr = [], [root] if root else [], True
    while level:
        vals = [n.val for n in level]
        out.append(vals if ltr else vals[::-1])   # flip every other level
        ltr = not ltr
        level = [c for n in level for c in (n.left, n.right) if c]
    return out`,
  examples: [
    { label: 'Classic', input: { root: [3, 9, 20, null, null, 15, 7] } },
    { label: 'Four levels', input: { root: [1, 2, 3, 4, 5, 6, 7, 8, 9] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15, true)
    const { frames, push } = recorder()
    const out: (number | string)[][] = []
    let level = t.root === null ? [] : [t.root], ltr = true
    while (level.length) {
      const vals = level.map((id) => t.nodes[id].val)
      out.push(ltr ? vals : [...vals].reverse())
      push({ note: `Level ${out.length}: ${ltr ? 'left to right' : 'right to left'} gives [${out[out.length - 1].join(', ')}].`, line: 5, trees: [t.snap({ tones: Object.fromEntries(level.map((id) => [id, ltr ? 'active' : 'compare'])) })], aux: [{ kind: 'list', label: 'out', items: out.map((l) => `[${l.join(', ')}]`), hot: [out.length - 1] }] })
      ltr = !ltr
      level = level.flatMap((id) => [t.nodes[id].left, t.nodes[id].right].filter((c): c is number => c !== null))
    }
    push({ note: 'Done.', line: 8, trees: [t.snap({})], vars: { result: JSON.stringify(out) } })
    return frames
  },
}
