import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { parseTree, type Tree } from '../viz/tree'

export const leafSimilar: Problem = {
  id: 872,
  slug: 'leaf-similar-trees',
  title: 'Leaf-Similar Trees',
  difficulty: 'Easy',
  category: 'Binary Tree - DFS',
  prompt: 'The leaf value sequence of a binary tree is its leaves read from left to right. Return whether two trees have the same leaf value sequence.',
  intuition: 'Any depth-first traversal that visits left before right meets the leaves in left-to-right order. Collect each tree\'s leaves with a DFS and compare the two lists.',
  steps: ['DFS: at a node with no children, record its value.', 'Recurse left, then right, so the leaves are recorded left to right.', 'Compare the two sequences.'],
  time: 'O(n₁ + n₂)',
  space: 'O(n₁ + n₂) for the sequences, plus O(h) for recursion',
  concepts: ['dfs-recursion', 'binary-tree'],
  pitfalls: ['The trees can have completely different shapes. Only the leaf sequence matters.'],
  code: `def leafSimilar(root1, root2):
    def leaves(node, out):
        if not node:
            return out
        if not node.left and not node.right:
            out.append(node.val)
        leaves(node.left, out)
        leaves(node.right, out)
        return out
    return leaves(root1, []) == leaves(root2, [])`,
  examples: [
    { label: 'Similar', input: { root1: [3, 5, 1, 6, 2, 9, 8, null, null, 7, 4], root2: [3, 5, 1, 6, 7, 4, 2, null, null, null, null, null, null, 9, 8] } },
    { label: 'Order differs', input: { root1: [1, 2, 3], root2: [1, 3, 2] } },
  ],
  visualize(input) {
    const t1 = parseTree(input, 'root1', 15), t2 = parseTree(input, 'root2', 15)
    const { frames, push } = recorder()
    const tones1: Record<number, Tone> = {}, tones2: Record<number, Tone> = {}
    const seq1: (number | string)[] = [], seq2: (number | string)[] = []
    const snap = (note: string, line: number) => push({ note, line, trees: [t1.snap({ label: 'root1', tones: { ...tones1 } }), t2.snap({ label: 'root2', tones: { ...tones2 } })], aux: [{ kind: 'row', label: 'leaves of root1', values: [...seq1] }, { kind: 'row', label: 'leaves of root2', values: [...seq2] }] })
    const walk = (t: Tree, id: number | null, seq: (number | string)[], tones: Record<number, Tone>, name: string) => {
      if (id === null) return
      const nd = t.nodes[id]
      if (nd.left === null && nd.right === null) { seq.push(nd.val); tones[id] = 'found'; snap(`${name}: ${nd.val} is a leaf, so record it.`, 6) }
      else tones[id] = 'muted'
      walk(t, nd.left, seq, tones, name)
      walk(t, nd.right, seq, tones, name)
    }
    walk(t1, t1.root, seq1, tones1, 'root1')
    walk(t2, t2.root, seq2, tones2, 'root2')
    const same = JSON.stringify(seq1) === JSON.stringify(seq2)
    snap(same ? 'Both leaf sequences match. True.' : 'The leaf sequences differ. False.', 10)
    frames[frames.length - 1].vars = { result: same ? 'True' : 'False' }
    return frames
  },
}
