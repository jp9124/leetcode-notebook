import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const pairSum: Problem = {
  id: 2130,
  slug: 'maximum-twin-sum-of-a-linked-list',
  title: 'Maximum Twin Sum of a Linked List',
  difficulty: 'Medium',
  category: 'Linked List',
  prompt: 'In a list of even length n, node i and node n − 1 − i are twins. Return the largest sum of a pair of twins.',
  intuition: 'Twins pair the first half with the second half read backwards. Reverse the first half while fast and slow pointers find the middle: every step slow takes, it also flips the link behind it. Then `prev` walks back through the first half while `slow` walks forward through the second, and each step meets a pair of twins.',
  steps: ['Move fast two steps and slow one. Reverse each node slow leaves behind (prev collects them).', 'When fast reaches the end, prev heads the reversed first half and slow heads the second half.', 'Walk both together, tracking the maximum of prev.val + slow.val.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['fast-slow', 'linked-list'],
  pitfalls: ['Copying the values into an array is simpler but uses O(n) extra space.', 'In Python, the one-line reversal step works because the right-hand side is evaluated before anything is assigned.'],
  code: `def pairSum(head):
    slow = fast = head
    prev = None
    while fast and fast.next:          # reverse the first half while finding the middle
        fast = fast.next.next
        slow.next, prev, slow = prev, slow, slow.next
    best = 0
    while slow:                        # walk both halves inward
        best = max(best, prev.val + slow.val)
        prev, slow = prev.next, slow.next
    return best`,
  examples: [
    { label: '4 nodes', input: { list: [5, 4, 2, 1] } },
    { label: '6 nodes', input: { list: [4, 2, 2, 3, 7, 1] } },
  ],
  visualize(input) {
    const v = numArray(input, 'list', 2, 10)
    const n = v.length
    if (n % 2) throw new Error('"list" must have an even number of nodes')
    const { frames, push } = recorder()
    const half = n / 2
    const rev: number[] = []
    for (let s = 0; s < half; s++) {
      rev.unshift(v[s])
      push({ note: `fast jumps two nodes. slow hands node ${v[s]} to the reversed first half.`, line: 6, chains: [{ label: 'reversed first half (prev)', vals: [...rev], pointers: { prev: 0 } }, { label: 'still to visit (slow)', vals: v.slice(s + 1), pointers: { slow: 0 } }] })
    }
    let best = 0
    for (let k = 0; k < half; k++) {
      const a = rev[k], b = v[half + k]
      const nb = a + b > best
      if (nb) best = a + b
      push({ note: `Twins ${a} + ${b} = ${a + b}${nb ? ', a new best' : ''}.`, line: 9, chains: [{ label: 'first half reversed', vals: rev, pointers: { prev: k }, tones: { [k]: 'active' } }, { label: 'second half', vals: v.slice(half), pointers: { slow: k }, tones: { [k]: 'active' } }], vars: { best } })
    }
    push({ note: `The largest twin sum is ${best}.`, line: 11, chains: [{ vals: v }], vars: { result: best } })
    return frames
  },
}
