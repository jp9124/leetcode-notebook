import type { Problem } from '../types'
import { recorder } from '../viz/helpers'
import { heappop, heappush, heapTree, numLt } from '../viz/heap'

export const smallestInfiniteSet: Problem = {
  id: 2336,
  slug: 'smallest-number-in-infinite-set',
  title: 'Smallest Number in Infinite Set',
  difficulty: 'Medium',
  category: 'Heap / Priority Queue',
  prompt: 'Design a set that starts out holding every positive integer. `popSmallest()` removes and returns the smallest number, and `addBack(num)` puts a number back if it isn\'t already there.',
  intuition: 'The set can\'t be stored, but most of it has a simple shape: every number from some `next` upward is still present. Popping from that region just returns `next` and increments it. The exceptions are numbers below `next` that were added back. Keep those in a min-heap, plus a set to avoid duplicates, and pop from the heap first because they\'re all smaller than `next`.',
  steps: ['State: `next` (everything ≥ next is present), a min-heap and a membership set for added-back numbers below next.', 'popSmallest: if the heap isn\'t empty, pop it. Otherwise return next and increment it.', 'addBack(num): only if num < next and it isn\'t already in the heap, push it.'],
  time: 'O(log n) per operation',
  space: 'O(number of addBacks)',
  concepts: ['heap', 'hash-set'],
  pitfalls: ['addBack of a number ≥ next does nothing. It\'s already in the set.', 'Without the membership set, adding back the same number twice would put a duplicate in the heap.'],
  code: `import heapq

class SmallestInfiniteSet:
    def __init__(self):
        self.next = 1                  # every number >= next is still in the set
        self.heap = []                 # numbers below next that were added back
        self.inheap = set()
    def popSmallest(self):
        if self.heap:                  # added-back numbers are all smaller than next
            x = heapq.heappop(self.heap)
            self.inheap.remove(x)
            return x
        self.next += 1
        return self.next - 1
    def addBack(self, num):
        if num < self.next and num not in self.inheap:
            self.inheap.add(num)
            heapq.heappush(self.heap, num)`,
  examples: [
    { label: 'LeetCode', input: { ops: [['addBack', 2], ['popSmallest'], ['popSmallest'], ['popSmallest'], ['addBack', 1], ['popSmallest'], ['popSmallest'], ['popSmallest']] } },
    { label: 'Duplicates', input: { ops: [['popSmallest'], ['popSmallest'], ['addBack', 1], ['addBack', 1], ['addBack', 5], ['popSmallest'], ['popSmallest']] } },
  ],
  visualize(input) {
    const ops = input?.ops
    if (!Array.isArray(ops) || ops.length < 1 || ops.length > 12 || !ops.every((o) => Array.isArray(o) && ((o[0] === 'popSmallest' && o.length === 1) || (o[0] === 'addBack' && Number.isInteger(o[1]) && o[1] >= 1 && o[1] <= 1000))))
      throw new Error('"ops" must be 1–12 operations like ["popSmallest"] or ["addBack", 3]')
    const { frames, push } = recorder()
    let next = 1
    const heap: number[] = [], inheap = new Set<number>(), out: (number | null)[] = []
    const label = (o: any[]) => (o[0] === 'addBack' ? `addBack(${o[1]})` : 'popSmallest()')
    const snap = (note: string, line: number, i: number, tones: Record<number, 'found' | 'active'> = {}) => push({
      note, line,
      trees: [heapTree(heap, 'added-back heap', tones)],
      array: { label: 'next onward (all present)', values: [next, next + 1, next + 2, '…'], tones: { 0: 'active' } },
      aux: [{ kind: 'list', label: 'calls', items: ops.map(label), hot: [i] }, { kind: 'list', label: 'output', items: out.map((x) => (x === null ? 'null' : String(x))) }],
      vars: { next },
    })
    snap('The set starts as every positive integer: next = 1 and the heap is empty.', 5, -1)
    ops.forEach((o: any[], i: number) => {
      if (o[0] === 'popSmallest') {
        if (heap.length) {
          const x = heappop(heap, numLt); inheap.delete(x); out.push(x)
          snap(`The heap holds added-back numbers, all smaller than next. Pop its minimum, ${x}.`, 12, i)
        } else {
          next++; out.push(next - 1)
          snap(`The heap is empty, so return next = ${next - 1} and move next up to ${next}.`, 14, i)
        }
      } else {
        const num = o[1]
        out.push(null)
        if (num < next && !inheap.has(num)) {
          inheap.add(num); heappush(heap, num, numLt)
          snap(`${num} < next = ${next} and isn't in the heap yet, so push it back.`, 18, i, { [heap.indexOf(num)]: 'found' })
        } else snap(num >= next ? `${num} ≥ next = ${next}, so it's still in the set. Nothing to do.` : `${num} is already in the heap. Nothing to do.`, 16, i)
      }
    })
    frames[frames.length - 1].vars = { next, result: JSON.stringify(out) }
    return frames
  },
}
