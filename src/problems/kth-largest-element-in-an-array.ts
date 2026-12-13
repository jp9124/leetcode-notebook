import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'
import { heappop, heappush, heapTree, numLt } from '../viz/heap'

export const findKthLargest: Problem = {
  id: 215,
  slug: 'kth-largest-element-in-an-array',
  title: 'Kth Largest Element in an Array',
  difficulty: 'Medium',
  category: 'Heap / Priority Queue',
  prompt: 'Return the k-th largest element of `nums` (by sorted position, so duplicates count separately).',
  intuition: 'Stream the numbers through a min-heap capped at size k. Anything that drops out was smaller than k other numbers, so it can\'t be the answer. When the stream ends, the heap holds the k largest, and its top (the smallest of them) is the k-th largest.',
  steps: ['Push each number.', 'If the heap grows past k, pop its smallest.', 'Return heap[0].'],
  time: 'O(n log k)',
  space: 'O(k)',
  concepts: ['heap'],
  pitfalls: ['Quickselect averages O(n) but degrades to O(n²) in the worst case. A good follow-up to mention.'],
  code: `import heapq

def findKthLargest(nums, k):
    heap = []                       # min-heap of the k largest so far
    for n in nums:
        heapq.heappush(heap, n)
        if len(heap) > k:
            heapq.heappop(heap)     # drop the smallest
    return heap[0]`,
  examples: [{ label: 'k = 2', input: { nums: [3, 2, 1, 5, 6, 4], k: 2 } }, { label: 'Duplicates', input: { nums: [3, 2, 3, 1, 2, 4, 5, 5, 6], k: 4 } }],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 12)
    const k = integer(input, 'k', 1, nums.length)
    const { frames, push } = recorder()
    const h: number[] = []
    const snap = (note: string, line: number, i?: number) => push({ note, line, array: { values: nums, tones: i !== undefined ? { [i]: 'active' as Tone } : {} }, trees: [heapTree(h, `min-heap (at most ${k})`, h.length ? { 0: 'found' } : {})], vars: { k } })
    nums.forEach((n, i) => {
      heappush(h, n, numLt)
      snap(`Push ${n}.`, 6, i)
      if (h.length > k) { const x = heappop(h, numLt); snap(`Size > ${k}: pop the smallest (${x}). It can't be the answer.`, 8, i) }
    })
    snap(`The top is the ${k}th largest: ${h[0]}.`, 9)
    frames[frames.length - 1].vars = { result: h[0] }
    return frames
  },
}
