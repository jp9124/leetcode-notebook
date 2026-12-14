import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { callStack, parseTree } from '../viz/tree'

export const lcaBinaryTree: Problem = {
  id: 236,
  slug: 'lowest-common-ancestor-of-a-binary-tree',
  title: 'Lowest Common Ancestor of a Binary Tree',
  difficulty: 'Medium',
  category: 'Binary Tree - DFS',
  prompt: 'Given two nodes `p` and `q` of a binary tree (not necessarily a BST), return their lowest common ancestor: the deepest node that has both as descendants. A node counts as its own descendant.',
  intuition: 'Ask each subtree what it found: p, q, the answer itself, or nothing. If a node is p or q, it reports itself without looking further. If p turns up in one subtree and q in the other, this node is where they meet. Otherwise, pass up whatever one side found.',
  steps: ['If the node is None, p or q, return it.', 'Recurse into both children.', 'Both results non-empty: this node is the LCA.', 'Otherwise return the non-empty one, or None.'],
  time: 'O(n)',
  space: 'O(h)',
  concepts: ['dfs-recursion', 'binary-tree'],
  pitfalls: ['If p is an ancestor of q, the search returns p as soon as it reaches it, which is correct, because a node is its own descendant.', 'Without BST ordering you can\'t pick a side, so both subtrees have to be searched.'],
  code: `def lowestCommonAncestor(root, p, q):
    if not root or root == p or root == q:
        return root
    left = lowestCommonAncestor(root.left, p, q)
    right = lowestCommonAncestor(root.right, p, q)
    if left and right:                 # p and q are on different sides
        return root
    return left or right`,
  examples: [
    { label: 'Different sides', input: { root: [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p: 5, q: 1 } },
    { label: 'Ancestor of the other', input: { root: [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p: 5, q: 4 } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    const pv = integer(input, 'p', -1000, 1000), qv = integer(input, 'q', -1000, 1000)
    const ids = Object.keys(t.nodes).map(Number)
    const vals = ids.map((i) => t.nodes[i].val)
    if (new Set(vals).size !== vals.length) throw new Error('tree values must be unique')
    const pid = ids.find((i) => t.nodes[i].val === pv), qid = ids.find((i) => t.nodes[i].val === qv)
    if (pid === undefined || qid === undefined) throw new Error('p and q must be values in the tree')
    const { frames, push } = recorder()
    const tones: Record<number, Tone> = {}, badges: Record<number, string> = {}
    const calls: string[] = []
    const snap = (note: string, line: number, h?: 'push' | 'pop') => push({ note, line, trees: [t.snap({ tones: { ...tones, [pid]: tones[pid] ?? 'compare', [qid]: tones[qid] ?? 'compare' }, badges: { ...badges }, tags: { p: pid, q: qid } })], aux: [callStack(calls, h)] })
    const go = (id: number | null): number | null => {
      if (id === null) return null
      const v = t.nodes[id].val
      calls.push(`lca(${v})`)
      if (id === pid || id === qid) {
        badges[id] = `→ ${v}`; tones[id] = 'found'
        snap(`${v} is ${id === pid ? 'p' : 'q'}, so report it upward without searching below.`, 3, 'push')
        calls.pop(); return id
      }
      tones[id] = 'active'
      snap(`Search both subtrees of ${v}.`, 4, 'push')
      const l = go(t.nodes[id].left), r = go(t.nodes[id].right)
      calls.pop()
      if (l !== null && r !== null) {
        tones[id] = 'found'; badges[id] = '★ LCA'
        snap(`p and q came up from different sides of ${v}, so ${v} is the lowest common ancestor.`, 7, 'pop')
        return id
      }
      const up = l ?? r
      badges[id] = up === null ? '∅' : `→ ${t.nodes[up].val}`
      tones[id] = up === null ? 'muted' : 'compare'
      snap(up === null ? `Nothing below ${v}. Report None.` : `Only one side found something. Pass ${t.nodes[up].val} up.`, 8, 'pop')
      return up
    }
    const ans = go(t.root)!
    snap(`The LCA of ${pv} and ${qv} is ${t.nodes[ans].val}.`, 8)
    frames[frames.length - 1].vars = { result: t.nodes[ans].val }
    return frames
  },
}
