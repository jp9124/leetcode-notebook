import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const mergeTwoLists: Problem = {
  id: 21,
  slug: 'merge-two-sorted-lists',
  title: 'Merge Two Sorted Lists',
  difficulty: 'Easy',
  category: 'Linked List',
  prompt: 'Merge two sorted linked lists `list1` and `list2` into one sorted list by splicing their nodes together, and return its head.',
  intuition: 'Like the merge step of merge sort: compare the two front nodes and attach the smaller one to the result. A dummy head node means you never have to special-case "the result is still empty". When one list runs out, attach the rest of the other in one go.',
  steps: [
    'dummy = tail = a placeholder node.',
    'While both lists have nodes: attach the smaller front node to tail, and advance that list.',
    'Advance tail.',
    'Attach whatever remains (l1 or l2). Return dummy.next.',
  ],
  time: 'O(m + n)',
  space: 'O(1): nodes are re-linked, not copied',
  concepts: ['linked-list', 'two-pointers'],
  pitfalls: ['Return dummy.next, not dummy.', 'Using <= keeps equal values in their original order (stable).'],
  code: `def mergeTwoLists(l1, l2):
    dummy = tail = ListNode()
    while l1 and l2:
        if l1.val <= l2.val:
            tail.next, l1 = l1, l1.next
        else:
            tail.next, l2 = l2, l2.next
        tail = tail.next
    tail.next = l1 or l2
    return dummy.next`,
  examples: [
    { label: 'Classic', input: { list1: [1, 2, 4], list2: [1, 3, 4] } },
    { label: 'Uneven', input: { list1: [5], list2: [1, 2, 3, 8] } },
  ],
  visualize(input) {
    const a = numArray(input, 'list1', 0, 6), b = numArray(input, 'list2', 0, 6)
    if ([a, b].some((l) => l.some((x, i) => i && x < l[i - 1]))) throw new Error('both lists must be sorted')
    const { frames, push } = recorder()
    let i = 0, j = 0
    const out: (number | string)[] = ['D']
    const used = (len: number, k: number) => Object.fromEntries(Array.from({ length: k }, (_, x) => [x, 'muted' as Tone]).slice(0, len))
    const snap = (note: string, line: number, pick?: 'a' | 'b') => push({
      note, line,
      chains: [
        { label: 'l1', vals: a, pointers: { l1: i }, tones: { ...used(a.length, i), ...(i < a.length ? { [i]: (pick === 'a' ? 'found' : 'compare') as Tone } : {}) } },
        { label: 'l2', vals: b, pointers: { l2: j }, tones: { ...used(b.length, j), ...(j < b.length ? { [j]: (pick === 'b' ? 'found' : 'compare') as Tone } : {}) } },
        { label: 'merged (D = dummy)', vals: out, pointers: { tail: out.length - 1 }, tones: { 0: 'muted', [out.length - 1]: out.length > 1 ? 'found' : 'muted' } },
      ],
    })
    snap('A dummy node gives the result a fixed starting point.', 2)
    while (i < a.length && j < b.length) {
      if (a[i] <= b[j]) { snap(`${a[i]} ≤ ${b[j]}: take from l1.`, 5, 'a'); out.push(a[i++]) }
      else { snap(`${a[i]} > ${b[j]}: take from l2.`, 7, 'b'); out.push(b[j++]) }
      snap('Advance tail.', 8)
    }
    const rest = i < a.length ? a.slice(i) : b.slice(j)
    if (rest.length) { out.push(...rest); i = a.length; j = b.length; snap(`One list ran out. Attach the rest (${rest.join(' → ')}) in a single link.`, 9) }
    snap('Return dummy.next.', 10)
    frames[frames.length - 1].vars = { result: `[${out.slice(1).join(', ')}]` }
    return frames
  },
}
