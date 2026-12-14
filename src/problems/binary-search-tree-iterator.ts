import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { parseTree } from '../viz/tree'

export const bstIterator: Problem = {
  id: 173,
  slug: 'binary-search-tree-iterator',
  title: 'Binary Search Tree Iterator',
  difficulty: 'Medium',
  category: 'Binary Tree General',
  prompt: 'Implement an iterator over a BST that returns values in ascending order: `next()` returns the next smallest value and `hasNext()` says whether any remain. Both should be O(1) amortised, using O(h) memory.',
  intuition: 'This is an in-order traversal with its recursion unrolled into an explicit stack, paused between steps. The stack holds the path of nodes whose left side is done but which haven\'t been returned yet. next() pops the top (the smallest remaining value), then pushes the left spine of its right subtree, which holds its successors. Each node is pushed and popped once, so the cost is amortised O(1).',
  steps: ['__init__: push the left spine from the root.', 'next: pop a node, push the left spine of node.right, and return node.val.', 'hasNext: the stack is non-empty.'],
  time: 'O(1) amortised per call',
  space: 'O(h)',
  concepts: ['bst', 'stack', 'iter-next', 'design'],
  pitfalls: ['Flattening the whole tree into a list in the constructor works, but uses O(n) memory instead of O(h).'],
  code: `class BSTIterator:
    def __init__(self, root):
        self.stack = []
        self._push_left(root)
    def _push_left(self, node):
        while node:                    # the next smallest is at the bottom-left
            self.stack.append(node)
            node = node.left
    def next(self):
        node = self.stack.pop()
        self._push_left(node.right)    # its successor lies in the right subtree
        return node.val
    def hasNext(self):
        return bool(self.stack)`,
  examples: [
    { label: 'LeetCode', input: { root: [7, 3, 15, null, null, 9, 20], ops: [['next'], ['next'], ['hasNext'], ['next'], ['hasNext'], ['next'], ['hasNext'], ['next'], ['hasNext']] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    const ops = input?.ops
    if (!Array.isArray(ops) || ops.length < 1 || ops.length > 20 || !ops.every((o) => Array.isArray(o) && o.length === 1 && (o[0] === 'next' || o[0] === 'hasNext'))) throw new Error('"ops" must be up to 20 of ["next"] or ["hasNext"]')
    const { frames, push } = recorder()
    const stack: number[] = [], out: (number | boolean)[] = []
    const done: Record<number, Tone> = {}
    const pushLeft = (id: number | null) => { while (id !== null) { stack.push(id); id = t.nodes[id].left } }
    const snap = (note: string, line: number, i: number, hot?: 'push' | 'pop') => push({ note, line, trees: [t.snap({ tones: { ...done, ...Object.fromEntries(stack.map((s) => [s, 'compare'])) } })], aux: [{ kind: 'stack', label: 'stack', items: stack.map((s) => String(t.nodes[s].val)), hot }, { kind: 'list', label: 'calls', items: ops.map((o: string[]) => `${o[0]}()`), hot: [i] }, { kind: 'list', label: 'output', items: out.map(String) }] })
    pushLeft(t.root)
    snap('The constructor pushes the left spine. The top is the smallest value.', 7, -1, 'push')
    ops.forEach((o: string[], i: number) => {
      if (o[0] === 'next') {
        if (!stack.length) throw new Error('next() called with no values left')
        const id = stack.pop()!
        done[id] = 'found'; out.push(t.nodes[id].val as number)
        pushLeft(t.nodes[id].right)
        snap(`Pop ${t.nodes[id].val}${t.nodes[id].right !== null ? ', then push the left spine of its right subtree' : ''}.`, 12, i, 'pop')
      } else { out.push(stack.length > 0); snap(`hasNext(): the stack ${stack.length ? 'isn\'t' : 'is'} empty, so ${stack.length > 0}.`, 14, i) }
    })
    frames[frames.length - 1].vars = { result: JSON.stringify(out) }
    return frames
  },
}
