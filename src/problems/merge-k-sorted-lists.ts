import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { heappop, heappush, heapTree } from '../viz/heap'

type Item = [number, number] // [val, list index]
const lt = (x: Item, y: Item) => x[0] < y[0] || (x[0] === y[0] && x[1] < y[1])

export const mergeKLists: Problem = {
  id: 23,
  slug: 'merge-k-sorted-lists',
  title: 'Merge k Sorted Lists',
  difficulty: 'Hard',
  category: 'Linked List',
  prompt: 'Merge `k` sorted linked lists into one sorted linked list and return it.',
  intuition: 'The next node of the result is always the smallest of the k current heads. A min-heap of those k heads hands it over in O(log k). Pop the smallest, attach it, and push that list\'s next node. The heap never holds more than k items.',
  steps: [
    'Push each non-empty list\'s head as (val, i, node). The index i breaks ties, because nodes themselves can\'t be compared.',
    'Pop the smallest, attach it to the tail, and advance the tail.',
    'If that node has a next, push it.',
    'Repeat until the heap is empty.',
  ],
  time: 'O(N log k): N nodes in total',
  space: 'O(k) for the heap',
  concepts: ['heap', 'linked-list'],
  pitfalls: [
    'Without the tiebreaker i, Python compares ListNode objects when values are equal and raises a TypeError.',
    'Alternative: merge the lists in pairs (divide and conquer), also O(N log k).',
  ],
  code: `import heapq

def mergeKLists(lists):
    heap = [(l.val, i, l) for i, l in enumerate(lists) if l]
    heapq.heapify(heap)
    dummy = tail = ListNode()
    while heap:
        val, i, node = heapq.heappop(heap)
        tail.next = node
        tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next`,
  examples: [
    { label: 'Classic', input: { lists: [[1, 4, 5], [1, 3, 4], [2, 6]] } },
    { label: 'Four lists', input: { lists: [[2, 9], [1, 5, 7], [3], [4, 6, 8]] } },
  ],
  visualize(input) {
    const lists = input?.lists
    if (!Array.isArray(lists) || lists.length < 1 || lists.length > 5 || !lists.every((l) => Array.isArray(l) && l.length <= 5 && l.every((x: unknown) => typeof x === 'number') && l.every((x: number, i: number) => !i || x >= l[i - 1])))
      throw new Error('"lists" must be 1–5 sorted lists of up to 5 numbers')
    const ls: number[][] = lists
    const { frames, push } = recorder()
    const ptr = ls.map(() => 0)
    const heap: Item[] = []
    const out: number[] = []
    const snap = (note: string, line: number, hot?: number) => push({
      note, line,
      chains: [
        ...ls.map((l, k) => {
          const tones: Record<number, Tone> = {}
          l.forEach((_, x) => { if (x < ptr[k]) tones[x] = 'muted'; else if (x === ptr[k] && hot === k) tones[x] = 'found' })
          return { label: `list ${k}`, vals: l, pointers: { [`p${k}`]: ptr[k] }, tones }
        }),
        { label: 'result', vals: out, tones: out.length ? { [out.length - 1]: 'found' as Tone } : {} },
      ],
      trees: [heapTree(heap.map(([v, k]) => `${v}·L${k}`), 'min-heap  (value·list)', heap.length ? { 0: 'active' } : {})],
    })
    ls.forEach((l, k) => { if (l.length) heappush(heap, [l[0], k], lt) })
    snap('Push every list\'s head. The smallest head sits at the top of the heap.', 5)
    while (heap.length) {
      const [v, k] = heappop(heap, lt)
      snap(`Pop ${v} from list ${k}: it is the smallest remaining node overall.`, 8, k)
      out.push(v)
      ptr[k]++
      snap(`Attach ${v} to the result.`, 10)
      if (ptr[k] < ls[k].length) {
        heappush(heap, [ls[k][ptr[k]], k], lt)
        snap(`List ${k} has more: push its next node ${ls[k][ptr[k]]}.`, 12)
      }
    }
    snap('Heap empty: every node has been merged.', 13)
    frames[frames.length - 1].vars = { result: `[${out.join(', ')}]` }
    return frames
  },
}
