import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const middleNode: Problem = {
  id: 876,
  slug: 'middle-of-the-linked-list',
  title: 'Middle of the Linked List',
  difficulty: 'Easy',
  category: 'Linked List',
  prompt: 'Return the middle node of a linked list. If there are two middle nodes, return the second one.',
  intuition: 'Move two pointers from the head: slow takes one step and fast takes two. When fast reaches the end, slow has covered half the distance and is at the middle. This is one pass, with no need to count the length first.',
  steps: ['slow = fast = head.', 'While fast and fast.next: slow one step, fast two.', 'Return slow.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['fast-slow', 'linked-list'],
  pitfalls: ['The loop condition decides which middle you get. `fast and fast.next` gives the second middle for even lengths.'],
  code: `def middleNode(head):
    slow = fast = head
    while fast and fast.next:          # fast moves twice as fast
        slow = slow.next
        fast = fast.next.next
    return slow`,
  examples: [
    { label: 'Odd', input: { list: [1, 2, 3, 4, 5] } },
    { label: 'Even', input: { list: [1, 2, 3, 4, 5, 6] } },
  ],
  visualize(input) {
    const v = numArray(input, 'list', 1, 10)
    const { frames, push } = recorder()
    let slow = 0, fast = 0
    const snap = (note: string, line: number) => push({ note, line, chains: [{ vals: v, tones: { [slow]: 'active', ...(fast < v.length ? { [fast]: 'compare' } : {}) }, pointers: { slow, ...(fast < v.length ? { fast } : {}) } }] })
    snap('Both pointers start at the head.', 2)
    while (fast < v.length && fast + 1 < v.length) { slow++; fast += 2; snap(fast < v.length ? 'slow moves one step, fast moves two.' : 'fast ran off the end.', 5) }
    const res = v.slice(slow)
    push({ note: `slow is at the middle: ${v[slow]}.`, line: 6, chains: [{ vals: v, tones: Object.fromEntries(res.map((_, k) => [slow + k, 'found'])), pointers: { slow } }], vars: { result: JSON.stringify(res) } })
    return frames
  },
}
