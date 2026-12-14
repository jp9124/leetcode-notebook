import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'
import { Tree } from '../viz/tree'

export const sortedArrayToBST: Problem = {
  id: 108,
  slug: 'convert-sorted-array-to-binary-search-tree',
  title: 'Convert Sorted Array to Binary Search Tree',
  difficulty: 'Easy',
  category: 'Divide & Conquer',
  prompt: 'Turn a sorted array into a height-balanced BST, where the two subtrees of every node differ in height by at most 1.',
  intuition: 'Choose the middle element as the root. Everything to its left is smaller (the left subtree) and everything to its right is larger (the right subtree), and both halves have nearly equal sizes. Doing the same recursively in each half keeps every node balanced.',
  steps: ['build(lo, hi): if lo > hi, return None.', 'mid = (lo + hi) // 2 becomes the node.', 'left = build(lo, mid − 1), right = build(mid + 1, hi).'],
  time: 'O(n)',
  space: 'O(log n) recursion',
  concepts: ['bst', 'dfs-recursion'],
  pitfalls: ['Either middle works for even lengths, so several answers are valid. LeetCode accepts any balanced BST.', 'Pass index bounds instead of slicing, which would copy O(n log n) elements in total.'],
  code: `def sortedArrayToBST(nums):
    def build(lo, hi):
        if lo > hi:
            return None
        mid = (lo + hi) // 2           # middle element becomes the root
        node = TreeNode(nums[mid])
        node.left = build(lo, mid - 1)
        node.right = build(mid + 1, hi)
        return node
    return build(0, len(nums) - 1)`,
  examples: [
    { label: '5 values', input: { nums: [-10, -3, 0, 5, 9] } },
    { label: '7 values', input: { nums: [1, 2, 3, 4, 5, 6, 7] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 15)
    if (nums.some((v, i) => i && v <= nums[i - 1])) throw new Error('"nums" must be strictly increasing')
    const { frames, push } = recorder()
    const t = new Tree()
    const used: Record<number, Tone> = {}
    const build = (lo: number, hi: number, parent: number | null, side: 'left' | 'right' | null) => {
      if (lo > hi) return
      const mid = (lo + hi) >> 1
      const id = t.add(nums[mid])
      if (parent === null) t.root = id; else t.nodes[parent][side!] = id
      used[mid] = 'found'
      push({ note: `The middle of [${nums.slice(lo, hi + 1).join(', ')}] is ${nums[mid]}: it becomes the node.`, line: 6, trees: [t.snap({ tones: { [id]: 'active' } })], array: { values: nums, tones: { ...used, [mid]: 'active' }, window: [lo, hi] } })
      build(lo, mid - 1, id, 'left')
      build(mid + 1, hi, id, 'right')
    }
    build(0, nums.length - 1, null, null)
    push({ note: 'Balanced BST built.', line: 10, trees: [t.snap({})], vars: { result: JSON.stringify(t.toLevel()) } })
    return frames
  },
}
