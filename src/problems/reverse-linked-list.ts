import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const reverseList: Problem = {
  id: 206,
  slug: 'reverse-linked-list',
  title: 'Reverse Linked List',
  difficulty: 'Easy',
  category: 'Linked List',
  prompt: 'Given the `head` of a singly linked list, reverse the list and return the new head.',
  intuition: 'Walk the list once and flip each arrow to point backwards. Flipping curr.next would lose the rest of the list, so save it in `nxt` first. `prev` trails one step behind as the head of the reversed part.',
  steps: [
    'prev = None, curr = head.',
    'Save nxt = curr.next.',
    'Flip: curr.next = prev.',
    'Advance both: prev = curr, curr = nxt.',
    'When curr is None, prev is the new head.',
  ],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['linked-list'],
  pitfalls: ['The order of the four assignments matters. Draw it out if you forget.', 'The recursive version uses O(n) stack space.'],
  code: `def reverseList(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
  examples: [
    { label: '5 nodes', input: { list: [1, 2, 3, 4, 5] } },
    { label: '2 nodes', input: { list: [7, 9] } },
  ],
  visualize(input) {
    const nodes = numArray(input, 'list', 1, 8)
    const n = nodes.length
    const NONE_L = -1, NONE_R = n
    const next: (number | null)[] = nodes.map((_, i) => (i + 1 < n ? i + 1 : null))
    const { frames, push } = recorder()
    let prev = NONE_L, curr = 0
    const val = (p: number) => (p < 0 || p >= n ? 'None' : nodes[p])
    const ls = (extra: Record<string, number> = {}) => ({ nodes, next, pointers: { prev, curr, ...extra } })
    push({ note: 'prev starts at None, curr at the head.', line: 2, list: ls(), vars: { prev: 'None', curr: val(curr) } })
    while (curr !== NONE_R) {
      const nx = next[curr] ?? NONE_R
      push({ note: `Save nxt = curr.next (${val(nx)}) before we overwrite it.`, line: 4, list: ls({ nxt: nx }), vars: { prev: val(prev), curr: val(curr), nxt: val(nx) } })
      next[curr] = prev === NONE_L ? null : prev
      push({ note: `Flip: ${nodes[curr]}.next now points to ${val(prev)}.`, line: 5, list: ls({ nxt: nx }), vars: { prev: val(prev), curr: val(curr), nxt: val(nx) } })
      prev = curr
      push({ note: `prev moves to ${val(prev)}.`, line: 6, list: ls({ nxt: nx }), vars: { prev: val(prev), curr: val(curr), nxt: val(nx) } })
      curr = nx
      push({ note: `curr moves to ${val(curr)}.`, line: 7, list: ls({ nxt: nx }), vars: { prev: val(prev), curr: val(curr), nxt: val(nx) } })
    }
    push({ note: `curr is None. Return prev (${val(prev)}), the new head.`, line: 8, list: ls(), vars: { result: val(prev) } })
    return frames
  },
}
