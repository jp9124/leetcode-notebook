import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { callStack, parseTree } from '../viz/tree'

export const isSymmetric: Problem = {
  id: 101,
  slug: 'symmetric-tree',
  title: 'Symmetric Tree',
  difficulty: 'Easy',
  category: 'Binary Tree General',
  prompt: 'Return whether a binary tree is a mirror image of itself around its centre.',
  intuition: 'A tree is symmetric when its left and right subtrees mirror each other. Two trees a and b are mirrors when their roots match, a\'s left mirrors b\'s right, and a\'s right mirrors b\'s left. Recurse on those pairs, so the outer pair and the inner pair are checked at every level.',
  steps: ['mirror(a, b): if either is missing, they match only if both are.', 'Otherwise: a.val == b.val, mirror(a.left, b.right) and mirror(a.right, b.left).', 'Answer: mirror(root.left, root.right).'],
  time: 'O(n)',
  space: 'O(h)',
  concepts: ['binary-tree', 'dfs-recursion'],
  pitfalls: ['Compare a.left with b.right, the outside pair, not a.left with b.left.', 'An iterative version pushes the pairs (a.left, b.right) and (a.right, b.left) onto a queue.'],
  code: `def isSymmetric(root):
    def mirror(a, b):
        if not a or not b:
            return a is b              # both empty, or a mismatch
        return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)
    return mirror(root.left, root.right)`,
  examples: [
    { label: 'Symmetric', input: { root: [1, 2, 2, 3, 4, 4, 3] } },
    { label: 'Not symmetric', input: { root: [1, 2, 2, null, 3, null, 3] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    const { frames, push } = recorder()
    const tones: Record<number, Tone> = {}
    const calls: string[] = []
    const v = (id: number | null) => (id === null ? '∅' : String(t.nodes[id].val))
    const mirror = (a: number | null, b: number | null): boolean => {
      calls.push(`mirror(${v(a)}, ${v(b)})`)
      let ok: boolean
      if (a === null || b === null) {
        ok = a === b
        if (!ok) { if (a !== null) tones[a] = 'bad'; if (b !== null) tones[b] = 'bad' }
        push({ note: ok ? 'Both sides are empty, which matches.' : 'One side is empty and the other isn\'t. Not a mirror.', line: 4, trees: [t.snap({ tones: { ...tones } })], aux: [callStack(calls)] })
      } else {
        const same = t.nodes[a].val === t.nodes[b].val
        tones[a] = tones[b] = same ? 'found' : 'bad'
        push({ note: same ? `${v(a)} == ${v(b)}. Now check the outer pair and the inner pair.` : `${v(a)} ≠ ${v(b)}. Not a mirror.`, line: 5, trees: [t.snap({ tones: { ...tones, [a]: same ? 'active' : 'bad', [b]: same ? 'active' : 'bad' } })], aux: [callStack(calls, 'push')] })
        ok = same && mirror(t.nodes[a].left, t.nodes[b].right) && mirror(t.nodes[a].right, t.nodes[b].left)
      }
      calls.pop()
      return ok
    }
    const res = mirror(t.nodes[t.root!].left, t.nodes[t.root!].right)
    push({ note: res ? 'Every pair mirrored. Symmetric.' : 'A pair failed. Not symmetric.', line: 6, trees: [t.snap({ tones: { ...tones } })], vars: { result: res ? 'True' : 'False' } })
    return frames
  },
}
