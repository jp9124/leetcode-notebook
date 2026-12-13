import type { ArrayState, Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'
import { callStack, Tree } from '../viz/tree'

export const buildTree: Problem = {
  id: 105,
  slug: 'construct-binary-tree-from-preorder-and-inorder-traversal',
  title: 'Construct Binary Tree from Preorder and Inorder Traversal',
  difficulty: 'Medium',
  category: 'Tree',
  prompt: 'Given the `preorder` and `inorder` traversals of a binary tree with unique values, rebuild the tree and return its root.',
  intuition: 'Preorder lists the root first, so it tells you which node comes next. Inorder puts everything in the left subtree before the root and everything in the right subtree after it, so it tells you where to split. Take the next preorder value as the root, find it in inorder, then build the left part and the right part the same way.',
  steps: [
    'Map each value to its inorder index for O(1) lookups.',
    '`build(lo, hi)` builds the subtree covering inorder[lo..hi]. An empty range gives None.',
    'The next preorder value is this subtree\'s root. Its inorder index `mid` splits the range.',
    'Build left from (lo, mid−1) first, because preorder lists the whole left subtree before the right. Then build right from (mid+1, hi).',
  ],
  time: 'O(n): each value placed once, with O(1) lookups',
  space: 'O(n) for the map, plus O(h) recursion',
  concepts: ['dfs-recursion', 'hash-map', 'iter-next', 'binary-tree'],
  pitfalls: [
    'Build left before right. The preorder stream is consumed in exactly that order.',
    'Slicing lists (inorder[:mid]) in every call is O(n²). Pass index bounds instead.',
  ],
  code: `def buildTree(preorder, inorder):
    index = {v: i for i, v in enumerate(inorder)}
    pre = iter(preorder)
    def build(lo, hi):
        if lo > hi:
            return None
        val = next(pre)
        node = TreeNode(val)
        mid = index[val]
        node.left = build(lo, mid - 1)
        node.right = build(mid + 1, hi)
        return node
    return build(0, len(inorder) - 1)`,
  examples: [
    { label: 'Classic', input: { preorder: [3, 9, 20, 15, 7], inorder: [9, 3, 15, 20, 7] } },
    { label: 'Bigger', input: { preorder: [1, 2, 4, 5, 3, 6, 7], inorder: [4, 2, 5, 1, 6, 3, 7] } },
    { label: 'Left chain', input: { preorder: [4, 3, 2, 1], inorder: [1, 2, 3, 4] } },
  ],
  visualize(input) {
    const preorder = numArray(input, 'preorder', 1, 12)
    const inorder = numArray(input, 'inorder', 1, 12)
    const bad = new Error('preorder and inorder must contain the same unique values from one tree')
    if (preorder.length !== inorder.length || new Set(inorder).size !== inorder.length || !preorder.every((v) => inorder.includes(v))) throw bad
    const index = new Map(inorder.map((v, i) => [v, i]))
    const t = new Tree()
    const { frames, push } = recorder()
    const calls: string[] = []
    const tones: Record<number, Tone> = {}
    let pi = 0
    const snap = (note: string, line: number, lo: number, hi: number, mid?: number, hot?: 'push' | 'pop') => {
      const inTones: Record<number, Tone> = {}
      inorder.forEach((_, i) => {
        if (i < lo || i > hi) inTones[i] = 'muted'
        else if (mid !== undefined) inTones[i] = i === mid ? 'found' : i < mid ? 'compare' : 'active'
      })
      const preTones: Record<number, Tone> = Object.fromEntries(preorder.map((_, i) => [i, i < pi ? 'muted' : 'none']).filter(([, v]) => v !== 'none'))
      const arrays: ArrayState[] = [
        { label: 'preorder  (next → root of current subtree)', values: preorder, tones: preTones, pointers: pi < preorder.length ? { next: pi } : {} },
        { label: 'inorder  (left part | root | right part)', values: inorder, tones: inTones, window: lo <= hi ? [lo, hi] : undefined, pointers: { lo, hi, ...(mid !== undefined ? { mid } : {}) } },
      ]
      push({ note, line, arrays, trees: [t.snap({ label: 'tree so far', tones })], aux: [callStack(calls, hot)], vars: { lo, hi, ...(mid !== undefined ? { mid } : {}) } })
    }
    const build = (lo: number, hi: number, parent: number | null, side: 'left' | 'right' | null): number | null => {
      calls.push(`build(${lo}, ${hi})`)
      if (lo > hi) { snap(`Range (${lo}, ${hi}) is empty, so this child is None.`, 6, lo, hi, undefined, 'push'); calls.pop(); return null }
      if (pi >= preorder.length) throw bad
      const val = preorder[pi++]
      const mid = index.get(val)!
      if (mid < lo || mid > hi) throw bad
      const id = t.add(val)
      if (parent === null) t.root = id
      else t.nodes[parent][side!] = id
      Object.keys(tones).forEach((k) => { if (tones[+k] === 'active') tones[+k] = 'compare' })
      tones[id] = 'active'
      snap(`next(pre) = ${val}: it becomes the root of this range${parent !== null ? ` (${t.val(parent)}'s ${side} child)` : ''}.`, 8, lo, hi, undefined, 'push')
      snap(`${val} sits at inorder index ${mid}: indices ${lo}..${mid - 1} form its left subtree, ${mid + 1}..${hi} its right.`, 9, lo, hi, mid)
      build(lo, mid - 1, id, 'left')
      build(mid + 1, hi, id, 'right')
      tones[id] = 'found'
      snap(`The subtree rooted at ${val} is complete.`, 12, lo, hi, mid, 'pop')
      calls.pop()
      return id
    }
    build(0, inorder.length - 1, null, null)
    push({ note: 'Tree rebuilt.', line: 13, trees: [t.snap({ tones })], vars: { result: 'root' } })
    return frames
  },
}
