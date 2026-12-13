import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const reorderList: Problem = {
  id: 143,
  slug: 'reorder-list',
  title: 'Reorder List',
  difficulty: 'Medium',
  category: 'Linked List',
  prompt: 'Reorder L0 → L1 → … → Ln into L0 → Ln → L1 → Ln−1 → L2 → … in place.',
  intuition: 'The result alternates between the front half and the back half read backwards. That splits into three classic sub-problems: find the middle (fast/slow pointers), reverse the second half (Reverse Linked List), then weave the two halves together.',
  steps: [
    'Find the middle with slow/fast pointers, then cut the list after slow.',
    'Reverse the second half.',
    'Weave: take one node from the first half, then one from the reversed second half, and repeat.',
  ],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['fast-slow', 'linked-list'],
  pitfalls: ['Cut the first half (slow.next = None), or the result loops back on itself.', 'Save both next pointers before re-linking during the weave.'],
  code: `def reorderList(head):
    slow, fast = head, head.next
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    second = slow.next
    slow.next = None
    prev = None
    while second:
        second.next, prev, second = prev, second, second.next
    first, second = head, prev
    while second:
        tmp1, tmp2 = first.next, second.next
        first.next = second
        second.next = tmp1
        first, second = tmp1, tmp2`,
  examples: [
    { label: 'Even', input: { list: [1, 2, 3, 4] } },
    { label: 'Odd', input: { list: [1, 2, 3, 4, 5, 6, 7] } },
  ],
  visualize(input) {
    const vals = numArray(input, 'list', 2, 9)
    const n = vals.length
    const { frames, push } = recorder()
    let slow = 0, fast = 1
    push({ note: 'Phase 1: find the middle. fast starts one ahead, so slow stops at the end of the first half.', line: 2, chains: [{ vals, pointers: { slow, fast } }] })
    while (fast < n && fast + 1 < n) {
      slow++; fast += 2
      push({ note: 'slow moves 1, fast moves 2.', line: 4, chains: [{ vals, pointers: { slow, fast: Math.min(fast, n) } }] })
    }
    const first = vals.slice(0, slow + 1)
    let rest = vals.slice(slow + 1)
    let rev: number[] = []
    push({ note: `Cut after ${vals[slow]}. First half: ${first.join('→')}. Second half: ${rest.join('→')}.`, line: 6, chains: [{ label: 'first half', vals: first, tones: { [first.length - 1]: 'compare' } }, { label: 'second half', vals: rest }] })
    while (rest.length) {
      rev = [rest[0], ...rev]
      rest = rest.slice(1)
      push({ note: `Phase 2: move ${rev[0]} to the front of the reversed part.`, line: 9, chains: [{ label: 'first half', vals: first }, { label: 'second (remaining)', vals: rest }, { label: 'reversed (prev)', vals: rev, tones: { 0: 'active' } }] })
    }
    const out: number[] = []
    let a = [...first], b = [...rev]
    while (b.length) {
      out.push(a[0], b[0])
      a = a.slice(1); b = b.slice(1)
      push({ note: `Phase 3: weave ${out[out.length - 2]} then ${out[out.length - 1]}.`, line: 15, chains: [{ label: 'first', vals: a }, { label: 'second', vals: b }, { label: 'result', vals: out, tones: { [out.length - 2]: 'found', [out.length - 1]: 'found' } }] })
    }
    out.push(...a)
    const tones: Record<number, Tone> = {}
    push({ note: `Done: ${out.join(' → ')}.`, line: 15, chains: [{ label: 'result', vals: out, tones }], vars: { result: `[${out.join(', ')}]` } })
    return frames
  },
}
