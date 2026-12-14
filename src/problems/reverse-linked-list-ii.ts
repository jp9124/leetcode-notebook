import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const reverseBetween: Problem = {
  id: 92,
  slug: 'reverse-linked-list-ii',
  title: 'Reverse Linked List II',
  difficulty: 'Medium',
  category: 'Linked List',
  prompt: 'Reverse the nodes from position `left` to position `right` (1-indexed) of a linked list, in one pass, and return the head.',
  intuition: 'Walk to `prev`, the node just before the sublist. A dummy node in front of the head lets left = 1 work the same way. Then reverse by repeated "head insertion": cur is the original first node of the sublist, which ends up last. Each step takes the node after cur, unlinks it, and puts it right after prev. After right − left moves, the sublist is reversed and still attached at both ends.',
  steps: ['dummy → head. Move prev left − 1 steps.', 'cur = prev.next.', 'Repeat right − left times: nxt = cur.next, cur.next = nxt.next, nxt.next = prev.next, prev.next = nxt.', 'Return dummy.next.'],
  time: 'O(right)',
  space: 'O(1)',
  concepts: ['linked-list', 'two-pointers'],
  pitfalls: ['Without a dummy node, left = 1 needs a special case.', 'cur doesn\'t move. It stays the same node, drifting toward the end of the sublist as nodes jump in front of it.'],
  code: `def reverseBetween(head, left, right):
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(left - 1):          # walk to the node before the sublist
        prev = prev.next
    cur = prev.next
    for _ in range(right - left):      # move cur.next to the front, one at a time
        nxt = cur.next
        cur.next = nxt.next
        nxt.next = prev.next
        prev.next = nxt
    return dummy.next`,
  examples: [
    { label: '2..4', input: { list: [1, 2, 3, 4, 5], left: 2, right: 4 } },
    { label: 'Whole list', input: { list: [3, 5, 7, 9], left: 1, right: 4 } },
    { label: 'Single', input: { list: [5], left: 1, right: 1 } },
  ],
  visualize(input) {
    const v = numArray(input, 'list', 1, 9)
    const left = integer(input, 'left', 1, v.length), right = integer(input, 'right', left, v.length)
    const { frames, push } = recorder()
    const order = v.map((_, i) => i)
    const cur = left - 1
    const show = (note: string, line: number, hot?: number) => {
      const tones: Record<number, Tone> = {}
      order.forEach((id, pos) => { if (pos >= left - 1 && pos <= right - 1) tones[pos] = 'compare'; if (id === cur) tones[pos] = 'active'; if (id === hot) tones[pos] = 'found' })
      push({ note, line, chains: [{ vals: order.map((id) => v[id]), tones, pointers: left > 1 ? { prev: left - 2 } : {} }] })
    }
    show(left > 1 ? `prev stops at ${v[left - 2]}, just before the sublist. cur = ${v[cur]}.` : `prev is the dummy node, since the sublist starts at the head. cur = ${v[cur]}.`, 6)
    for (let k = 0; k < right - left; k++) {
      const pos = order.indexOf(cur)
      const nxt = order[pos + 1]
      order.splice(pos + 1, 1); order.splice(left - 1, 0, nxt)
      show(`Unlink ${v[nxt]} (after cur) and insert it right after prev.`, 11, nxt)
    }
    const res = order.map((id) => v[id])
    push({ note: `Reversed positions ${left}…${right}: [${res.join(', ')}].`, line: 12, chains: [{ vals: res, tones: Object.fromEntries([...Array(right - left + 1).keys()].map((k) => [left - 1 + k, 'found'])) }], vars: { result: JSON.stringify(res) } })
    return frames
  },
}
