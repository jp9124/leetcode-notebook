import type { ChainState, Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const oddEvenList: Problem = {
  id: 328,
  slug: 'odd-even-linked-list',
  title: 'Odd Even Linked List',
  difficulty: 'Medium',
  category: 'Linked List',
  prompt: 'Group all the nodes at odd positions (1st, 3rd, …) first, followed by those at even positions, keeping the order within each group. Use O(1) extra space.',
  intuition: 'Weave two lists out of one. `odd` and `even` walk forward together. Each odd node links to the node after its even partner, and each even node links to the node after the new odd. Remember where the even list starts, so the last odd node can link to it at the end.',
  steps: ['odd = head, even = head.next, even_head = even.', 'While even and even.next exist: odd.next = even.next, move odd forward. Then even.next = odd.next, move even forward.', 'odd.next = even_head.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['linked-list'],
  pitfalls: ['"Odd" and "even" refer to positions, not values.', 'Save even_head before the loop. The loop changes even.'],
  code: `def oddEvenList(head):
    if not head:
        return None
    odd, even = head, head.next
    even_head = even
    while even and even.next:
        odd.next = even.next           # link the next odd node
        odd = odd.next
        even.next = odd.next           # link the next even node
        even = even.next
    odd.next = even_head               # odds first, then the evens
    return head`,
  examples: [
    { label: '5 nodes', input: { list: [1, 2, 3, 4, 5] } },
    { label: '6 nodes', input: { list: [2, 1, 3, 5, 6, 4] } },
  ],
  visualize(input) {
    const v = numArray(input, 'list', 1, 9)
    const n = v.length
    const { frames, push } = recorder()
    if (n < 3) { push({ note: 'With fewer than 3 nodes, the order is already odds then evens.', line: 6, chains: [{ vals: v }], vars: { result: JSON.stringify(v) } }); return frames }
    const odds = [0], evens = [1]
    const chains = (): ChainState[] => [
      { label: 'odd list', vals: odds.map((i) => v[i]), pointers: { odd: odds.length - 1 } },
      { label: 'even list', vals: evens.map((i) => v[i]), pointers: { even: evens.length - 1 } },
      { label: 'original', vals: v, tones: { ...Object.fromEntries(odds.map((i) => [i, 'found'])), ...Object.fromEntries(evens.map((i) => [i, 'compare'])) } },
    ]
    push({ note: 'Position 1 starts the odd list, position 2 the even list. Save even_head.', line: 5, chains: chains() })
    let even = 1
    while (even < n && even + 1 < n) {
      odds.push(even + 1)
      push({ note: `odd.next = even.next (${v[even + 1]}), then odd moves to it.`, line: 8, chains: chains() })
      if (even + 2 < n) { evens.push(even + 2) }
      push({ note: even + 2 < n ? `even.next = odd.next (${v[even + 2]}), then even moves to it.` : 'even.next = odd.next = None. The even list ends here.', line: 10, chains: chains() })
      even += 2
    }
    const res = [...odds, ...evens].map((i) => v[i])
    push({ note: `Link the last odd node to even_head: [${res.join(', ')}].`, line: 11, chains: [{ vals: res, tones: { ...Object.fromEntries(odds.map((_, i) => [i, 'found'])), ...Object.fromEntries(evens.map((_, i) => [odds.length + i, 'compare'])) } }], vars: { result: JSON.stringify(res) } })
    return frames
  },
}
