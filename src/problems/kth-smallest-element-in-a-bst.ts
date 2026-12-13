import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { parseTree } from '../viz/tree'

export const kthSmallest: Problem = {
  id: 230,
  slug: 'kth-smallest-element-in-a-bst',
  title: 'Kth Smallest Element in a BST',
  difficulty: 'Medium',
  category: 'Tree',
  prompt: 'Given the `root` of a binary search tree and an integer `k`, return the k-th smallest value (1-indexed).',
  intuition: 'An inorder traversal (left, node, right) of a BST visits values in sorted order. So run an inorder walk and stop at the k-th node you visit. Doing it with an explicit stack instead of recursion makes stopping early trivial and shows the traversal mechanics.',
  steps: [
    'Slide left as far as possible, pushing each node on the stack. The leftmost node is the smallest.',
    'Pop: this is the next node in sorted order. Count it.',
    'If it is the k-th, return it. Otherwise continue from its right child, which again means sliding left first.',
  ],
  time: 'O(h + k): slide down once, then visit k nodes',
  space: 'O(h) for the stack',
  concepts: ['bst', 'stack', 'dfs-recursion'],
  pitfalls: ['k is 1-indexed.', 'Follow-up: with frequent inserts, store subtree sizes in each node to answer in O(h).'],
  code: `def kthSmallest(root, k):
    stack, node = [], root
    while stack or node:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        k -= 1
        if k == 0:
            return node.val
        node = node.right`,
  examples: [
    { label: 'k = 3', input: { root: [5, 3, 6, 2, 4, null, null, 1], k: 3 } },
    { label: 'k = 1', input: { root: [3, 1, 4, null, 2], k: 1 } },
    { label: 'k = 6', input: { root: [8, 4, 12, 2, 6, 10, 14], k: 6 } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    let k = integer(input, 'k', 1, t.size)
    const order = t.inorder().map((id) => t.nodes[id].val as number)
    if (order.some((v, i) => i > 0 && v <= order[i - 1])) throw new Error('root must be a valid BST')
    const { frames, push } = recorder()
    const tones: Record<number, Tone> = {}
    const badges: Record<number, string> = {}
    const stack: number[] = []
    let node: number | null = t.root
    let count = 0
    const snap = (note: string, line: number, hot?: 'push' | 'pop') =>
      push({
        note, line, vars: { k },
        trees: [t.snap({ tones, badges, tags: node !== null ? { node } : {} })],
        aux: [{ kind: 'stack', label: 'stack', items: stack.map((id) => String(t.val(id))), hot }],
      })
    snap(`Inorder walk with an explicit stack. Looking for the ${k}${['st', 'nd', 'rd'][k - 1] ?? 'th'} smallest.`, 2)
    while (stack.length || node !== null) {
      while (node !== null) {
        stack.push(node)
        tones[node] = 'compare'
        const from = node
        node = t.nodes[node].left
        snap(`Push ${t.val(from)}, then go left to ${t.val(node)}.`, 5, 'push')
      }
      node = stack.pop()!
      tones[node] = 'active'
      snap(`Nothing further left. Pop ${t.val(node)}: the next value in sorted order.`, 7, 'pop')
      k--
      count++
      badges[node] = `#${count}`
      snap(`That's #${count}. k drops to ${k}.`, 8)
      if (k === 0) {
        tones[node] = 'found'
        snap(`k == 0, so ${t.val(node)} is the answer.`, 10)
        push({ note: `Answer: ${t.val(node)}.`, line: 10, trees: [t.snap({ tones, badges })], vars: { result: t.val(node) } })
        return frames
      }
      tones[node] = 'muted'
      const from = node
      node = t.nodes[node].right
      snap(`Continue with ${t.val(from)}'s right subtree (${t.val(node)}).`, 11)
    }
    return frames
  },
}
