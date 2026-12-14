import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { callStack, parseTree } from '../viz/tree'

export const deleteNode: Problem = {
  id: 450,
  slug: 'delete-node-in-a-bst',
  title: 'Delete Node in a BST',
  difficulty: 'Medium',
  category: 'Binary Search Tree',
  prompt: 'Delete the node with value `key` from a BST (if it exists) and return the root of the result. The tree must still be a valid BST.',
  intuition: 'Find the node the usual BST way. Removing it is easy when it has at most one child: replace it with that child. With two children, copy in its in-order successor (the smallest value in its right subtree). That value is larger than everything on the left and smaller than everything else on the right, so the order still holds. Then delete the successor from the right subtree, which has no left child and is easy to remove.',
  steps: ['key < val: delete from the left subtree. key > val: delete from the right.', 'Found, with one child or none: return the other child.', 'Two children: find the leftmost node of the right subtree, copy its value, and delete that value from the right subtree.'],
  time: 'O(h)',
  space: 'O(h) for recursion',
  concepts: ['bst', 'dfs-recursion'],
  pitfalls: ['Assign the recursive result back (`root.left = deleteNode(...)`). That assignment is how a child gets replaced.', 'Using the in-order predecessor (the largest on the left) works too and gives a different, equally valid tree.'],
  code: `def deleteNode(root, key):
    if not root:
        return None
    if key < root.val:
        root.left = deleteNode(root.left, key)
    elif key > root.val:
        root.right = deleteNode(root.right, key)
    else:
        if not root.left:
            return root.right
        if not root.right:
            return root.left
        succ = root.right              # smallest value in the right subtree
        while succ.left:
            succ = succ.left
        root.val = succ.val
        root.right = deleteNode(root.right, succ.val)
    return root`,
  examples: [
    { label: 'Two children', input: { root: [5, 3, 6, 2, 4, null, 7], key: 3 } },
    { label: 'Delete the root', input: { root: [5, 3, 6, 2, 4, null, 7], key: 5 } },
    { label: 'Missing key', input: { root: [5, 3, 6, 2, 4, null, 7], key: 0 } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15, true)
    const key = integer(input, 'key', -1000, 1000)
    const { frames, push } = recorder()
    const calls: string[] = []
    const tones: Record<number, Tone> = {}
    const snap = (note: string, line: number, hot: Record<number, Tone> = {}, h?: 'push' | 'pop') => push({ note, line, trees: [t.snap({ tones: { ...tones, ...hot } })], aux: [callStack(calls, h)], vars: { key } })
    const del = (id: number | null, k: number): number | null => {
      if (id === null) { snap(`Reached an empty spot: ${k} isn't here.`, 3); return null }
      const nd = t.nodes[id], v = nd.val as number
      calls.push(`delete(${v}, ${k})`)
      if (k < v) { tones[id] = 'compare'; snap(`${k} < ${v}: delete from the left subtree.`, 5, { [id]: 'active' }, 'push'); nd.left = del(nd.left, k); delete tones[id] }
      else if (k > v) { tones[id] = 'compare'; snap(`${k} > ${v}: delete from the right subtree.`, 7, { [id]: 'active' }, 'push'); nd.right = del(nd.right, k); delete tones[id] }
      else if (nd.left === null || nd.right === null) {
        const child = nd.left ?? nd.right
        snap(child === null ? `Found ${v}, a leaf. Remove it.` : `Found ${v}, with one child (${t.nodes[child].val}), which takes its place.`, nd.left === null ? 10 : 12, { [id]: 'bad' }, 'push')
        calls.pop()
        return child
      } else {
        let s = nd.right
        while (t.nodes[s].left !== null) s = t.nodes[s].left!
        snap(`Found ${v} with two children. Its in-order successor is ${t.nodes[s].val}, the leftmost node of the right subtree.`, 15, { [id]: 'bad', [s]: 'found' }, 'push')
        nd.val = t.nodes[s].val
        snap(`Copy ${nd.val} into this node, then delete the old ${nd.val} from the right subtree.`, 16, { [id]: 'found', [s]: 'bad' })
        nd.right = del(nd.right, nd.val as number)
      }
      calls.pop()
      return id
    }
    t.root = del(t.root, key)
    snap(t.root === null ? 'The tree is now empty.' : 'Done. Every node still satisfies the BST order.', 18)
    frames[frames.length - 1].vars = { result: t.root === null ? 'None' : JSON.stringify(t.toLevel()) }
    return frames
  },
}
