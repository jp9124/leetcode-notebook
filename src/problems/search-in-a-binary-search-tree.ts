import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { parseTree, Tree } from '../viz/tree'

export const searchBST: Problem = {
  id: 700,
  slug: 'search-in-a-binary-search-tree',
  title: 'Search in a Binary Search Tree',
  difficulty: 'Easy',
  category: 'Binary Search Tree',
  prompt: 'Find the node in a BST whose value is `val` and return the subtree rooted there, or None if there is no such node.',
  intuition: 'In a BST, everything smaller than a node lies to its left and everything larger to its right. One comparison tells you which side `val` must be on, so each step throws away a whole subtree. That makes it binary search on a tree.',
  steps: ['While the node exists and isn\'t val: go left if val is smaller, otherwise right.', 'Return the node, or None if the search fell off the tree.'],
  time: 'O(h): O(log n) when balanced, O(n) for a chain',
  space: 'O(1) iteratively',
  concepts: ['bst', 'binary-search'],
  pitfalls: ['The recursive version is just as short but uses O(h) stack.'],
  code: `def searchBST(root, val):
    while root and root.val != val:
        root = root.left if val < root.val else root.right
    return root`,
  examples: [
    { label: 'Found', input: { root: [4, 2, 7, 1, 3], val: 2 } },
    { label: 'Missing', input: { root: [4, 2, 7, 1, 3], val: 5 } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    const val = integer(input, 'val', -1000, 1000)
    const { frames, push } = recorder()
    const tones: Record<number, Tone> = {}
    let id: number | null = t.root
    while (id !== null && t.nodes[id].val !== val) {
      const v = t.nodes[id].val as number
      tones[id] = 'compare'
      push({ note: `${val} ${val < v ? '<' : '>'} ${v}, so the target can only be in the ${val < v ? 'left' : 'right'} subtree.`, line: 3, trees: [t.snap({ tones: { ...tones, [id]: 'active' }, tags: { root: id } })], vars: { val } })
      tones[id] = 'muted'
      id = val < v ? t.nodes[id].left : t.nodes[id].right
    }
    if (id === null) { push({ note: `Fell off the tree: ${val} isn't in it. Return None.`, line: 4, trees: [t.snap({ tones })], vars: { result: 'None' } }); return frames }
    const sub = new Tree()
    sub.nodes = t.nodes; sub.root = id
    const inSub: Record<number, Tone> = {}
    const mark = (n: number | null) => { if (n === null) return; inSub[n] = 'found'; mark(t.nodes[n].left); mark(t.nodes[n].right) }
    mark(id)
    push({ note: `Found ${val}. Return the subtree rooted here.`, line: 4, trees: [t.snap({ tones: { ...tones, ...inSub }, tags: { root: id } })], vars: { result: JSON.stringify(sub.toLevel()) } })
    return frames
  },
}
