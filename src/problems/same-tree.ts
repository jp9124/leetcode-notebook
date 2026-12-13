import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { callStack, parseTree } from '../viz/tree'

export const isSameTree: Problem = {
  id: 100,
  slug: 'same-tree',
  title: 'Same Tree',
  difficulty: 'Easy',
  category: 'Tree',
  prompt: 'Given the roots `p` and `q` of two binary trees, return `true` if they have exactly the same shape and the same values at every node.',
  intuition: 'Two trees are the same when their roots match, their left subtrees are the same, and their right subtrees are the same. Walk both trees in lockstep and stop at the first difference.',
  steps: [
    'Both None → identical (True).',
    'Only one None, or the values differ → not identical (False).',
    'Otherwise the answer is same(left, left) and same(right, right).',
  ],
  time: 'O(n): each pair of nodes compared once',
  space: 'O(h) recursion depth',
  concepts: ['dfs-recursion', 'binary-tree'],
  pitfalls: [
    'Check the None cases before reading .val, or you get an AttributeError.',
    'Python\'s `and` short-circuits: once the left side returns False, the right subtrees are never visited.',
  ],
  code: `def isSameTree(p, q):
    if not p and not q:
        return True
    if not p or not q or p.val != q.val:
        return False
    return isSameTree(p.left, q.left) and isSameTree(p.right, q.right)`,
  examples: [
    { label: 'Identical', input: { p: [1, 2, 3, 4], q: [1, 2, 3, 4] } },
    { label: 'Different shape', input: { p: [1, 2], q: [1, null, 2] } },
    { label: 'Swapped values', input: { p: [1, 2, 1], q: [1, 1, 2] } },
  ],
  visualize(input) {
    const P = parseTree(input, 'p', 12, true)
    const Q = parseTree(input, 'q', 12, true)
    const { frames, push } = recorder()
    const calls: string[] = []
    const tp: Record<number, Tone> = {}
    const tq: Record<number, Tone> = {}
    const snap = (note: string, line: number, hot?: 'push' | 'pop', vars?: Record<string, any>) =>
      push({ note, line, trees: [P.snap({ label: 'p', tones: tp }), Q.snap({ label: 'q', tones: tq })], aux: [callStack(calls, hot)], vars })
    const mark = (a: number | null, b: number | null, tone: Tone) => { if (a !== null) tp[a] = tone; if (b !== null) tq[b] = tone }

    const rec = (a: number | null, b: number | null): boolean => {
      calls.push(`same(${P.val(a)}, ${Q.val(b)})`)
      if (a === null && b === null) {
        snap('Both are None: empty matches empty.', 3, 'push')
        calls.pop()
        return true
      }
      if (a === null || b === null || P.nodes[a].val !== Q.nodes[b].val) {
        mark(a, b, 'bad')
        snap(a === null || b === null ? `One side is None and the other is ${a === null ? Q.val(b) : P.val(a)}: the shapes differ.` : `Values differ: ${P.val(a)} ≠ ${Q.val(b)}.`, 5, 'push')
        calls.pop()
        return false
      }
      mark(a, b, 'active')
      snap(`Both nodes are ${P.val(a)}. Compare the left children, then the right.`, 6, 'push')
      mark(a, b, 'compare')
      const ok = rec(P.nodes[a].left, Q.nodes[b].left) && rec(P.nodes[a].right, Q.nodes[b].right)
      mark(a, b, ok ? 'found' : 'bad')
      snap(ok ? `Everything under ${P.val(a)} matches. Return True.` : `A mismatch below ${P.val(a)}: return False up the stack.`, 6, 'pop')
      calls.pop()
      return ok
    }
    const ans = rec(P.root, Q.root)
    push({ note: ans ? 'The trees are identical.' : 'The trees are not the same.', line: 6, trees: [P.snap({ label: 'p', tones: tp }), Q.snap({ label: 'q', tones: tq })], aux: [callStack(calls)], vars: { result: ans ? 'True' : 'False' } })
    return frames
  },
}
