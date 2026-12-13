import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { parseTree } from '../viz/tree'

export const lcaBST: Problem = {
  id: 235,
  slug: 'lowest-common-ancestor-of-a-binary-search-tree',
  title: 'Lowest Common Ancestor of a BST',
  difficulty: 'Medium',
  category: 'Tree',
  prompt: 'Given a BST and two of its nodes `p` and `q`, return their lowest common ancestor: the deepest node that has both p and q as descendants. A node counts as its own descendant.',
  intuition: 'Walk down from the root. If p and q are both smaller than the current node, both live in the left subtree, so go left. If both are larger, go right. Otherwise they split here (or one of them is this node), and this node is the deepest one above both.',
  steps: [
    'Start at the root.',
    'Both values smaller → move left. Both larger → move right.',
    'Otherwise you have found the split point. Return it.',
  ],
  time: 'O(h): one path from the root',
  space: 'O(1): iterative, no recursion',
  concepts: ['bst', 'binary-tree'],
  pitfalls: [
    'If p is an ancestor of q, the answer is p itself. The "else" branch covers this, because node.val equals p.val.',
    'This uses the BST ordering. For a general binary tree (LeetCode 236) you need a full DFS instead.',
  ],
  code: `def lowestCommonAncestor(root, p, q):
    node = root
    while node:
        if p.val < node.val and q.val < node.val:
            node = node.left
        elif p.val > node.val and q.val > node.val:
            node = node.right
        else:
            return node`,
  examples: [
    { label: 'Split at root', input: { root: [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p: 2, q: 8 } },
    { label: 'Deep split', input: { root: [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p: 3, q: 5 } },
    { label: 'p is ancestor', input: { root: [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p: 2, q: 4 } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    const ids = t.inorder()
    const find = (key: 'p' | 'q') => {
      const id = ids.find((i) => t.nodes[i].val === input[key])
      if (id === undefined) throw new Error(`"${key}" must be a value in the tree`)
      return id
    }
    const pId = find('p'), qId = find('q')
    const p = t.nodes[pId].val as number, q = t.nodes[qId].val as number
    const { frames, push } = recorder()
    const tones: Record<number, Tone> = {}
    let node: number | null = t.root!
    const snap = (note: string, line: number, extra: Record<number, Tone> = {}) =>
      push({ note, line, vars: { 'p.val': p, 'q.val': q }, trees: [t.snap({ tones: { ...tones, [pId]: 'compare', [qId]: 'compare', ...extra }, tags: { p: pId, q: qId, ...(node !== null ? { node } : {}) } })] })
    snap(`Find the deepest node above both ${p} and ${q}.`, 2)
    while (node !== null) {
      const v = t.nodes[node].val as number
      if (p < v && q < v) {
        tones[node] = 'muted'
        snap(`${p} and ${q} are both < ${v}: both are in the left subtree.`, 4, { [node]: 'active' })
        node = t.nodes[node].left
        snap('Move left.', 5)
      } else if (p > v && q > v) {
        tones[node] = 'muted'
        snap(`${p} and ${q} are both > ${v}: both are in the right subtree.`, 6, { [node]: 'active' })
        node = t.nodes[node].right
        snap('Move right.', 7)
      } else {
        snap(v === p || v === q ? `${v} is one of the targets itself, and the other is below it.` : `${p} and ${q} fall on different sides of ${v}: the paths split here.`, 8, { [node]: 'active' })
        tones[node] = 'found'
        push({ note: `LCA = ${v}.`, line: 9, vars: { result: v }, trees: [t.snap({ tones: { ...tones, [pId]: pId === node ? 'found' : 'compare', [qId]: qId === node ? 'found' : 'compare' }, tags: { p: pId, q: qId } })] })
        return frames
      }
    }
    return frames
  },
}
