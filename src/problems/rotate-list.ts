import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const rotateRight: Problem = {
  id: 61,
  slug: 'rotate-list',
  title: 'Rotate List',
  difficulty: 'Medium',
  category: 'Linked List',
  prompt: 'Rotate a linked list to the right by `k` places.',
  intuition: 'Rotating right by k moves the last k nodes to the front. No nodes are moved, only one link is cut and one is added. First find the length n and the tail, and reduce k mod n. The new tail is node n − k − 1 (counting from 0). Cut after it, and link the old tail to the old head.',
  steps: ['Walk to the tail, counting n.', 'k %= n. If k == 0, return head.', 'Walk to node n − k − 1 (the new tail). The node after it is the new head.', 'Set new_tail.next = None and tail.next = old head.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['linked-list'],
  pitfalls: ['k can be far bigger than n. Reduce it first, or you\'ll walk the list k times.', 'Linking tail.next = head first makes a cycle, and then breaking it at the right spot works just as well.'],
  code: `def rotateRight(head, k):
    if not head:
        return head
    n, tail = 1, head
    while tail.next:                   # find the length and the tail
        tail = tail.next
        n += 1
    k %= n
    if k == 0:
        return head
    new_tail = head
    for _ in range(n - k - 1):
        new_tail = new_tail.next
    new_head = new_tail.next
    new_tail.next = None               # cut, then glue the old tail to the old head
    tail.next = head
    return new_head`,
  examples: [
    { label: 'k = 2', input: { list: [1, 2, 3, 4, 5], k: 2 } },
    { label: 'k > n', input: { list: [0, 1, 2], k: 4 } },
  ],
  visualize(input) {
    const v = numArray(input, 'list', 0, 9)
    let k = integer(input, 'k', 0, 1000)
    const { frames, push } = recorder()
    if (!v.length) { push({ note: 'An empty list stays empty.', line: 3, vars: { result: '[]' } }); return frames }
    const n = v.length
    push({ note: `Walk to the tail: n = ${n}.`, line: 7, chains: [{ vals: v, pointers: { tail: n - 1 } }], vars: { n } })
    k %= n
    if (k === 0) { push({ note: 'k mod n = 0, so the list is unchanged.', line: 10, chains: [{ vals: v }], vars: { result: JSON.stringify(v) } }); return frames }
    const nt = n - k - 1
    const tones: Record<number, Tone> = {}
    for (let x = nt + 1; x < n; x++) tones[x] = 'compare'
    push({ note: `k mod n = ${k}. The new tail is node ${nt} (${v[nt]}), and ${v[nt + 1]} becomes the new head.`, line: 14, chains: [{ vals: v, tones: { ...tones, [nt]: 'active' }, pointers: { new_tail: nt, new_head: nt + 1, tail: n - 1 } }], vars: { n, k } })
    const res = [...v.slice(nt + 1), ...v.slice(0, nt + 1)]
    push({ note: `Cut after ${v[nt]} and link ${v[n - 1]} → ${v[0]}: [${res.join(', ')}].`, line: 17, chains: [{ vals: res, tones: Object.fromEntries([...Array(k).keys()].map((x) => [x, 'compare'])) }], vars: { result: JSON.stringify(res) } })
    return frames
  },
}
