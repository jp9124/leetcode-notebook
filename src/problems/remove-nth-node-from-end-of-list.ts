import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const removeNthFromEnd: Problem = {
  id: 19,
  slug: 'remove-nth-node-from-end-of-list',
  title: 'Remove Nth Node From End of List',
  difficulty: 'Medium',
  category: 'Linked List',
  prompt: 'Remove the n-th node from the end of a linked list in one pass, and return the head.',
  intuition: 'Open a gap of n + 1 nodes between two pointers, then move them together. When the front pointer falls off the end, the back pointer is just before the node to delete, which is exactly where it needs to be to unlink it. A dummy node in front handles deleting the head.',
  steps: [
    'dummy → head; fast = slow = dummy.',
    'Move fast n + 1 steps ahead.',
    'Move both until fast is None. slow now sits just before the target.',
    'slow.next = slow.next.next.',
  ],
  time: 'O(L): one pass',
  space: 'O(1)',
  concepts: ['fast-slow', 'two-pointers', 'linked-list'],
  pitfalls: ['n + 1 steps (not n) lands slow before the target rather than on it.', 'Without the dummy, removing the head (n = length) needs a special case.'],
  code: `def removeNthFromEnd(head, n):
    dummy = ListNode(0, head)
    fast = slow = dummy
    for _ in range(n + 1):
        fast = fast.next
    while fast:
        fast, slow = fast.next, slow.next
    slow.next = slow.next.next
    return dummy.next`,
  examples: [
    { label: '2nd from end', input: { list: [1, 2, 3, 4, 5], n: 2 } },
    { label: 'Remove head', input: { list: [1, 2, 3], n: 3 } },
  ],
  visualize(input) {
    const vals = numArray(input, 'list', 1, 8)
    const n = integer(input, 'n', 1, vals.length)
    const chain = ['D', ...vals] as (number | string)[]
    const { frames, push } = recorder()
    let fast = 0, slow = 0
    const snap = (note: string, line: number, tones: Record<number, Tone> = {}, c = chain, ptrs: Record<string, number> = { slow, fast }) => push({ note, line, chains: [{ label: 'D = dummy', vals: c, pointers: ptrs, tones: { 0: 'muted', ...tones } }], vars: { n } })
    snap('Both pointers start at the dummy.', 3)
    for (let k = 0; k <= n; k++) { fast++; snap(`fast steps ahead (${k + 1}/${n + 1}).`, 5) }
    snap(`There is now a gap of ${n + 1} between them.`, 6)
    while (fast < chain.length) { fast++; slow++; snap('Move both one step.', 7) }
    const target = slow + 1
    snap(`fast is None, so slow sits just before the ${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'} node from the end (${chain[target]}).`, 8, { [slow]: 'compare', [target]: 'bad' })
    const after = chain.filter((_, i) => i !== target)
    snap(`Unlink it: slow.next = slow.next.next.`, 8, { [slow]: 'found' }, after, { slow })
    frames[frames.length - 1].vars = { result: `[${after.slice(1).join(', ')}]` }
    return frames
  },
}
