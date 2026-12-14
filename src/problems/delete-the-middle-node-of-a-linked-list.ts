import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const deleteMiddle: Problem = {
  id: 2095,
  slug: 'delete-the-middle-node-of-a-linked-list',
  title: 'Delete the Middle Node of a Linked List',
  difficulty: 'Medium',
  category: 'Linked List',
  prompt: 'Delete the middle node of a linked list, the node at index ⌊n / 2⌋ (0-based), and return the head.',
  intuition: 'To delete a node you need the node *before* it. Use fast and slow pointers, but give fast a head start of two steps. When fast runs off the end, slow is sitting just before the middle, and `slow.next = slow.next.next` unlinks it.',
  steps: ['A one-node list becomes empty.', 'slow = head, fast = head.next.next.', 'While fast and fast.next exist, move slow one step and fast two.', 'Unlink slow.next.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['fast-slow', 'linked-list'],
  pitfalls: ['Starting both pointers at head leaves slow *on* the middle, which is one node too far to unlink it.', 'For even lengths the middle is the second of the two central nodes (index n / 2).'],
  code: `def deleteMiddle(head):
    if not head.next:
        return None
    slow, fast = head, head.next.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    slow.next = slow.next.next         # slow sits just before the middle
    return head`,
  examples: [
    { label: 'Odd length', input: { list: [1, 3, 4, 7, 1, 2, 6] } },
    { label: 'Even length', input: { list: [1, 2, 3, 4] } },
    { label: 'Two nodes', input: { list: [2, 1] } },
  ],
  visualize(input) {
    const v = numArray(input, 'list', 1, 9)
    const n = v.length
    const { frames, push } = recorder()
    if (n === 1) { push({ note: 'Only one node, and it is the middle. The list becomes empty.', line: 3, chains: [{ vals: v, tones: { 0: 'bad' } }], vars: { result: '[]' } }); return frames }
    let slow = 0, fast = 2
    const chain = (t: Record<number, Tone> = {}) => ({ vals: v, pointers: { slow, fast: Math.min(fast, n) }, tones: t })
    push({ note: 'slow starts at the head. fast starts two nodes ahead.', line: 4, chains: [chain()], vars: { slow: v[slow], fast: fast < n ? v[fast] : 'None' } })
    while (fast < n && fast + 1 < n) {
      slow++; fast += 2
      push({ note: 'slow moves 1 step and fast moves 2.', line: 6, chains: [chain()], vars: { slow: v[slow], fast: fast < n ? v[fast] : 'None' } })
    }
    const mid = slow + 1
    push({ note: `fast can't move any further. The middle is slow.next (${v[mid]}, index ${mid}).`, line: 8, chains: [chain({ [slow]: 'active', [mid]: 'bad' })] })
    const rest = v.filter((_, i) => i !== mid)
    push({ note: `Unlink it: slow.next = slow.next.next. The list is now [${rest.join(', ')}].`, line: 9, chains: [{ vals: rest, tones: { [slow]: 'found' } }], vars: { result: JSON.stringify(rest) } })
    return frames
  },
}
