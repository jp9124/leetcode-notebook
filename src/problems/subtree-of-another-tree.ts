import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { callStack, parseTree } from '../viz/tree'

export const isSubtree: Problem = {
  id: 572,
  slug: 'subtree-of-another-tree',
  title: 'Subtree of Another Tree',
  difficulty: 'Easy',
  category: 'Tree',
  prompt: 'Given the roots of two binary trees, `root` and `subRoot`, return `true` if some node in `root` is the top of a subtree identical (same shape and values) to `subRoot`.',
  intuition: 'This is Same Tree inside a search. Visit every node of `root` and ask: "Is the tree starting here the same as subRoot?" The first yes wins. The helper `same` is the Same Tree solution, word for word.',
  steps: [
    'If root is None, there is nothing left to match → False.',
    'If same(root, subRoot) → True.',
    'Otherwise try the left subtree, then the right subtree.',
  ],
  time: 'O(m · n) worst case (m, n = tree sizes)',
  space: 'O(h) recursion depth',
  concepts: ['dfs-recursion', 'binary-tree'],
  pitfalls: [
    'A subtree must match all the way down to the leaves. [4, 1, 2, 0] does not contain [4, 1, 2] as a subtree, even though the top looks the same (see the "Extra leaf" example).',
    'Faster O(m + n) option: serialise both trees with null markers and run a string search.',
  ],
  code: `def isSubtree(root, subRoot):
    if not root:
        return False
    if same(root, subRoot):
        return True
    return isSubtree(root.left, subRoot) or isSubtree(root.right, subRoot)

def same(a, b):
    if not a or not b:
        return a is b
    return (a.val == b.val and
            same(a.left, b.left) and same(a.right, b.right))`,
  examples: [
    { label: 'Found', input: { root: [3, 4, 5, 1, 2], subRoot: [4, 1, 2] } },
    { label: 'Extra leaf', input: { root: [3, 4, 5, 1, 2, null, null, null, null, 0], subRoot: [4, 1, 2] } },
    { label: 'Deep match', input: { root: [1, 2, 3, null, null, 4, 5, 6], subRoot: [4, 6] } },
  ],
  visualize(input) {
    const R = parseTree(input, 'root', 12)
    const S = parseTree(input, 'subRoot', 6)
    const { frames, push } = recorder()
    const calls: string[] = []
    const tried: Record<number, Tone> = {}
    let tr: Record<number, Tone> = {}
    let ts: Record<number, Tone> = {}
    const snap = (note: string, line: number, hot?: 'push' | 'pop') =>
      push({ note, line, trees: [R.snap({ label: 'root', tones: { ...tried, ...tr } }), S.snap({ label: 'subRoot', tones: ts })], aux: [callStack(calls, hot)] })

    const same = (a: number | null, b: number | null): boolean => {
      calls.push(`same(${R.val(a)}, ${S.val(b)})`)
      if (a === null || b === null) {
        const ok = a === b
        if (!ok) { if (a !== null) tr[a] = 'bad'; if (b !== null) ts[b] = 'bad' }
        snap(ok ? 'Both None: this branch matches.' : `One side is None and the other is ${a === null ? S.val(b) : R.val(a)}: mismatch.`, 10, 'push')
        calls.pop()
        return ok
      }
      const eq = R.nodes[a].val === S.nodes[b].val
      tr[a] = eq ? 'found' : 'bad'
      ts[b] = eq ? 'found' : 'bad'
      snap(eq ? `${R.val(a)} = ${S.val(b)}. Keep comparing the children.` : `${R.val(a)} ≠ ${S.val(b)}.`, 11, 'push')
      const ok = eq && same(R.nodes[a].left, S.nodes[b].left) && same(R.nodes[a].right, S.nodes[b].right)
      calls.pop()
      return ok
    }

    const sub = (id: number | null): boolean => {
      calls.push(`isSubtree(${R.val(id)})`)
      if (id === null) { snap('Hit None: no match on this branch.', 3, 'push'); calls.pop(); return false }
      tr = { [id]: 'active' }
      ts = {}
      snap(`Could the tree starting at ${R.val(id)} be identical to subRoot?`, 4, 'push')
      if (same(id, S.root)) {
        snap(`Yes! The subtree rooted at ${R.val(id)} matches exactly.`, 5)
        calls.pop()
        return true
      }
      tr = {}
      ts = {}
      tried[id] = 'muted'
      snap(`No match starting at ${R.val(id)}. Search its children.`, 6)
      const ok = sub(R.nodes[id].left) || sub(R.nodes[id].right)
      calls.pop()
      return ok
    }
    const ans = sub(R.root)
    snap(ans ? 'subRoot appears inside root.' : 'No node of root starts a matching subtree.', 6)
    frames[frames.length - 1].vars = { result: ans ? 'True' : 'False' }
    return frames
  },
}
