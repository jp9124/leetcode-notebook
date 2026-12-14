import type { Problem } from '../types'
import { recorder } from '../viz/helpers'
import { parseTree } from '../viz/tree'

export const flatten: Problem = {
  id: 114,
  slug: 'flatten-binary-tree-to-linked-list',
  title: 'Flatten Binary Tree to Linked List',
  difficulty: 'Medium',
  category: 'Binary Tree General',
  prompt: 'Flatten a binary tree in place into a "linked list" that follows preorder, using right pointers as next and setting every left pointer to None.',
  intuition: 'In preorder, a node\'s right subtree comes right after the last node of its left subtree, which is the left subtree\'s rightmost node. So, for each node with a left child, hang the right subtree off that rightmost node, move the whole left subtree into the right slot, and clear left. Then step right and repeat. This is a Morris-style splice using O(1) extra space.',
  steps: ['node = root.', 'If node.left: find the rightmost node of the left subtree, attach node.right to it, then set node.right = node.left and node.left = None.', 'node = node.right.'],
  time: 'O(n): each edge is walked a constant number of times',
  space: 'O(1)',
  concepts: ['binary-tree', 'linked-list'],
  pitfalls: ['Remember node.left = None. The result must have no left children.', 'A recursive version (flatten right, flatten left, splice) is simpler, but uses O(h) stack.'],
  code: `def flatten(root):
    node = root
    while node:
        if node.left:
            pre = node.left
            while pre.right:           # rightmost node of the left subtree
                pre = pre.right
            pre.right = node.right     # hang the right subtree after it
            node.right = node.left     # move the left subtree to the right
            node.left = None
        node = node.right`,
  examples: [
    { label: 'Classic', input: { root: [1, 2, 5, 3, 4, null, 6] } },
    { label: 'Left chain', input: { root: [1, 2, null, 3] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15, true)
    const { frames, push } = recorder()
    let node = t.root
    push({ note: 'Splice each left subtree in between a node and its right subtree.', line: 2, trees: [t.snap({ tones: node !== null ? { [node]: 'active' } : {} })] })
    while (node !== null) {
      const n = t.nodes[node]
      if (n.left !== null) {
        let pre = n.left
        while (t.nodes[pre].right !== null) pre = t.nodes[pre].right!
        push({ note: `${n.val} has a left subtree. Its rightmost node is ${t.nodes[pre].val}.`, line: 7, trees: [t.snap({ tones: { [node]: 'active', [pre]: 'compare' } })] })
        t.nodes[pre].right = n.right; n.right = n.left; n.left = null
        push({ note: `Hang ${n.val}'s old right subtree under ${t.nodes[pre].val}, then move the left subtree to the right.`, line: 10, trees: [t.snap({ tones: { [node]: 'found', [pre]: 'compare' } })] })
      }
      node = n.right
    }
    push({ note: 'Flattened into a right-pointing chain in preorder.', line: 11, trees: [t.snap({})], vars: { result: JSON.stringify(t.toLevel()) } })
    return frames
  },
}
