import type { Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'
import { heapify, heappop, heappush, heapTree, numLt } from '../viz/heap'

export const kthLargestStream: Problem = {
  id: 703,
  slug: 'kth-largest-element-in-a-stream',
  title: 'Kth Largest Element in a Stream',
  difficulty: 'Easy',
  category: 'Heap / Priority Queue',
  prompt: 'Design a class that, after each `add(val)`, returns the k-th largest value seen so far.',
  intuition: 'Keep only the k largest values, in a min-heap. The smallest of them, at the top of the heap, is by definition the k-th largest overall. A new value either beats that top (push it, pop the old top) or doesn\'t matter.',
  steps: ['Initialise: heapify nums, then pop until only k remain.', 'add: push the value; if the size exceeds k, pop the smallest.', 'Return heap[0].'],
  time: 'add: O(log k)',
  space: 'O(k)',
  concepts: ['heap', 'design'],
  pitfalls: ['Use a min-heap, not a max-heap. You want quick access to the smallest of the top k.'],
  code: `import heapq

class KthLargest:
    def __init__(self, k, nums):
        self.k, self.heap = k, nums
        heapq.heapify(self.heap)
        while len(self.heap) > k:
            heapq.heappop(self.heap)      # keep only the k largest

    def add(self, val):
        heapq.heappush(self.heap, val)
        if len(self.heap) > self.k:
            heapq.heappop(self.heap)
        return self.heap[0]               # smallest of the k largest`,
  examples: [{ label: 'Classic', input: { k: 3, nums: [4, 5, 8, 2], adds: [3, 5, 10, 9, 4] } }],
  visualize(input) {
    const k = integer(input, 'k', 1, 7)
    const nums = numArray(input, 'nums', 0, 10)
    const adds = numArray(input, 'adds', 1, 8)
    if (nums.length < k - 1) throw new Error('nums needs at least k − 1 values')
    const { frames, push } = recorder()
    const h = [...nums]
    const out: string[] = []
    const snap = (note: string, line: number) => push({ note, line, trees: [heapTree(h, `min-heap of the ${k} largest`, h.length ? { 0: 'found' } : {})], aux: [{ kind: 'list', label: 'add() results', items: out }], vars: { k } })
    heapify(h, numLt)
    snap('heapify(nums).', 6)
    while (h.length > k) { const x = heappop(h, numLt); snap(`Too many: pop ${x}, which can't be among the ${k} largest.`, 8) }
    adds.forEach((v) => {
      heappush(h, v, numLt)
      snap(`add(${v}): push it.`, 11)
      if (h.length > k) { const x = heappop(h, numLt); snap(`Size > ${k}: pop the smallest (${x}).`, 13) }
      out.push(String(h[0]))
      snap(`The ${k}th largest = the top of the heap = ${h[0]}.`, 14)
    })
    frames[frames.length - 1].vars = { result: `[${out.join(', ')}]` }
    return frames
  },
}
