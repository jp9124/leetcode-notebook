import type { Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const hasCycle: Problem = {
  id: 141,
  slug: 'linked-list-cycle',
  title: 'Linked List Cycle',
  difficulty: 'Easy',
  category: 'Linked List',
  prompt: 'Given the `head` of a linked list, return `true` if some node can be reached again by following `next` pointers, i.e. the list loops. (`pos` in the input says which node the tail points back to; −1 means no loop.)',
  intuition: 'Floyd\'s tortoise and hare: one pointer moves one step at a time, the other two. On a straight list the fast one falls off the end. In a loop, the fast pointer gains one step per move on the slow one, so it must eventually land exactly on it. O(1) memory, unlike a visited set.',
  steps: [
    'slow = fast = head.',
    'While fast and fast.next exist: slow moves 1, fast moves 2.',
    'If they ever point to the same node → cycle.',
    'If fast reaches the end → no cycle.',
  ],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['fast-slow', 'linked-list'],
  pitfalls: ['Compare the nodes themselves (`is`), not their values. Different nodes can hold equal values.', 'Check both `fast` and `fast.next` before jumping two steps.'],
  code: `def hasCycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
  examples: [
    { label: 'Loop', input: { list: [3, 2, 0, -4], pos: 1 } },
    { label: 'Long loop', input: { list: [1, 2, 3, 4, 5, 6, 7], pos: 2 } },
    { label: 'No loop', input: { list: [1, 2, 3, 4], pos: -1 } },
  ],
  visualize(input) {
    const vals = numArray(input, 'list', 1, 9)
    const pos = integer(input, 'pos', -1, vals.length - 1)
    const n = vals.length
    const next = (i: number) => (i === n ? n : i + 1 < n ? i + 1 : pos >= 0 ? pos : n)
    const { frames, push } = recorder()
    let slow = 0, fast = 0, steps = 0
    const snap = (note: string, line: number, meet = false) =>
      push({ note, line, vars: { steps }, chains: [{ vals, cycleTo: pos >= 0 ? pos : undefined, pointers: { slow, fast }, tones: meet ? { [slow]: 'found' } : { [slow]: 'compare', [fast]: 'active' } }] })
    snap(pos >= 0 ? `The tail links back to index ${pos}. Both pointers start at the head.` : 'Both pointers start at the head.', 2)
    while (fast !== n && next(fast) !== n) {
      slow = next(slow)
      fast = next(next(fast))
      steps++
      if (slow === fast) {
        snap(`They meet at node ${vals[slow]}! Only a loop lets fast catch up with slow from behind.`, 7, true)
        frames[frames.length - 1].vars = { result: 'True' }
        return frames
      }
      snap(`slow → ${vals[slow]}, fast → ${fast === n ? 'None' : vals[fast]}.`, 5)
    }
    snap('fast reached the end of the list: there is no cycle.', 8)
    frames[frames.length - 1].vars = { result: 'False' }
    return frames
  },
}
