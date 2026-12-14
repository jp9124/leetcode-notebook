import type { ArrayState, Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { Tree } from '../viz/tree'

export const buildTreeInPost: Problem = {
  id: 106,
  slug: 'construct-binary-tree-from-inorder-and-postorder-traversal',
  title: 'Construct Binary Tree from Inorder and Postorder Traversal',
  difficulty: 'Medium',
  category: 'Binary Tree General',
  prompt: 'Given the inorder and postorder traversals of a binary tree with unique values, rebuild the tree.',
  intuition: 'Postorder visits a root after both of its subtrees, so the last value in postorder is the root. Its position in inorder splits the remaining values into the left subtree (before it) and the right subtree (after it). Popping from the end of postorder gives root, then the right subtree\'s nodes, then the left subtree\'s, so build the right child first. A value-to-index map makes each split O(1).',
  steps: ['pos = {value: inorder index}.', 'build(lo, hi): if empty, return None. Pop the root from postorder.', 'Build the right subtree from (pos + 1, hi), then the left from (lo, pos − 1).'],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['binary-tree', 'dfs-recursion', 'hash-map'],
  pitfalls: ['Build the right subtree before the left, because postorder read backwards is root, right, left.', 'Without the index map, searching inorder each time is O(n²).'],
  code: `def buildTree(inorder, postorder):
    pos = {v: i for i, v in enumerate(inorder)}
    def build(lo, hi):                 # inorder[lo..hi]
        if lo > hi:
            return None
        val = postorder.pop()          # postorder's last value is this subtree's root
        node = TreeNode(val)
        node.right = build(pos[val] + 1, hi)   # right first: we're popping from the end
        node.left = build(lo, pos[val] - 1)
        return node
    return build(0, len(inorder) - 1)`,
  examples: [
    { label: 'Classic', input: { inorder: [9, 3, 15, 20, 7], postorder: [9, 15, 7, 20, 3] } },
    { label: 'Bigger', input: { inorder: [4, 2, 5, 1, 6, 3, 7], postorder: [4, 5, 2, 6, 7, 3, 1] } },
  ],
  visualize(input) {
    const ino = input?.inorder, post = input?.postorder
    if (!Array.isArray(ino) || !Array.isArray(post) || ino.length < 1 || ino.length > 12 || ino.length !== post.length || !ino.every(Number.isInteger) || new Set(ino).size !== ino.length || [...ino].sort().join() !== [...post].sort().join())
      throw new Error('"inorder" and "postorder" must be the same 1–12 unique integers')
    const { frames, push } = recorder()
    const pos = new Map<number, number>(ino.map((v: number, i: number) => [v, i]))
    const t = new Tree()
    const stack = [...post] as number[]
    const placed: Record<number, Tone> = {}
    const arrs = (lo: number, hi: number, popped: number): ArrayState[] => {
      const tones: Record<number, Tone> = { ...placed }
      for (let x = lo; x <= hi; x++) tones[x] = tones[x] ?? 'compare'
      return [{ label: 'inorder', values: ino, tones, window: lo <= hi ? [lo, hi] : undefined }, { label: 'postorder', values: post, tones: Object.fromEntries(post.map((_: number, x: number) => [x, x >= post.length - popped ? 'muted' : 'default'])) as Record<number, Tone> }]
    }
    const build = (lo: number, hi: number, parent: number | null, side: 'left' | 'right' | null): void => {
      if (lo > hi) return
      const val = stack.pop()!
      const id = t.add(val)
      if (parent === null) t.root = id; else t.nodes[parent][side!] = id
      const p = pos.get(val)!
      placed[p] = 'found'
      push({ note: `Pop ${val} from postorder: it is the root of inorder[${lo}..${hi}]. Left of it: ${p - lo} node${p - lo === 1 ? '' : 's'}. Right: ${hi - p}.`, line: 7, trees: [t.snap({ tones: { [id]: 'active' } })], arrays: arrs(lo, hi, post.length - stack.length) })
      build(p + 1, hi, id, 'right')
      build(lo, p - 1, id, 'left')
    }
    build(0, ino.length - 1, null, null)
    push({ note: 'Every value is placed.', line: 11, trees: [t.snap({})], vars: { result: JSON.stringify(t.toLevel()) } })
    return frames
  },
}
