import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'
import { callStack } from '../viz/tree'

export const sortList: Problem = {
  id: 148,
  slug: 'sort-list',
  title: 'Sort List',
  difficulty: 'Medium',
  category: 'Divide & Conquer',
  prompt: 'Sort a linked list in O(n log n) time.',
  intuition: 'Merge sort suits linked lists. Splitting needs no copying (find the middle with slow/fast pointers and cut), and merging two sorted lists is just relinking nodes, with no extra array. Recurse on both halves and merge the results. The depth is log n and each level does O(n) work.',
  steps: ['A list of 0 or 1 nodes is sorted.', 'Find the middle with slow/fast pointers and cut the list in two.', 'Sort each half recursively.', 'Merge the two sorted halves.'],
  time: 'O(n log n)',
  space: 'O(log n) recursion (bottom-up merge sort makes it O(1))',
  concepts: ['linked-list', 'sorting', 'fast-slow', 'dfs-recursion'],
  pitfalls: ['Start fast at head.next, so that two nodes split 1 | 1. Starting both at head would recurse forever on two nodes.', 'Cut the list (slow.next = None) before recursing.'],
  code: `def sortList(head):
    if not head or not head.next:
        return head
    slow, fast = head, head.next
    while fast and fast.next:          # find the middle
        slow, fast = slow.next, fast.next.next
    mid, slow.next = slow.next, None   # split into two halves
    left, right = sortList(head), sortList(mid)
    tail = dummy = ListNode()
    while left and right:              # merge the sorted halves
        if left.val <= right.val:
            tail.next, left = left, left.next
        else:
            tail.next, right = right, right.next
        tail = tail.next
    tail.next = left or right
    return dummy.next`,
  examples: [
    { label: '4 nodes', input: { list: [4, 2, 1, 3] } },
    { label: '5 nodes', input: { list: [-1, 5, 3, 4, 0] } },
  ],
  visualize(input) {
    const v = numArray(input, 'list', 0, 10)
    const { frames, push } = recorder()
    const calls: string[] = []
    const sort = (a: number[]): number[] => {
      calls.push(`sort([${a.join(',')}])`)
      if (a.length < 2) { calls.pop(); return a }
      const h = Math.ceil(a.length / 2)
      const l0 = a.slice(0, h), r0 = a.slice(h)
      push({ note: `Split [${a.join(', ')}] at the middle.`, line: 7, chains: [{ label: 'left half', vals: l0 }, { label: 'right half', vals: r0 }], aux: [callStack(calls, 'push')] })
      const l = sort(l0), r = sort(r0)
      const out: number[] = []
      let i = 0, j = 0
      while (i < l.length && j < r.length) out.push(l[i] <= r[j] ? l[i++] : r[j++])
      out.push(...l.slice(i), ...r.slice(j))
      push({ note: `Merge [${l.join(', ')}] and [${r.join(', ')}] → [${out.join(', ')}].`, line: 16, chains: [{ label: 'left (sorted)', vals: l }, { label: 'right (sorted)', vals: r }, { label: 'merged', vals: out, tones: Object.fromEntries(out.map((_, k) => [k, 'found'])) }], aux: [callStack(calls, 'pop')] })
      calls.pop()
      return out
    }
    const res = sort(v)
    push({ note: `Sorted: [${res.join(', ')}].`, line: 17, chains: [{ vals: res }], vars: { result: JSON.stringify(res) } })
    return frames
  },
}
