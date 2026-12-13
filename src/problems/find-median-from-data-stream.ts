import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'
import { heappop, heappush, heapTree } from '../viz/heap'

const lt = (a: number, b: number) => a < b

export const medianFinder: Problem = {
  id: 295,
  slug: 'find-median-from-data-stream',
  title: 'Find Median from Data Stream',
  difficulty: 'Hard',
  category: 'Heap',
  prompt: 'Design `addNum(num)` and `findMedian()` for a stream of numbers. The median is the middle value of the sorted data, or the mean of the two middle values when the count is even.',
  intuition: 'Split the numbers into a lower half and an upper half. Keep the lower half in a max-heap and the upper half in a min-heap, so the two middle values are always sitting at the tops. Keep the halves balanced (the lower may hold one extra), and the median is read in O(1).',
  steps: [
    '`small`: a max-heap of the lower half (Python stores negated values). `large`: a min-heap of the upper half.',
    'addNum: push into small, then move small\'s largest into large. This keeps every value in small ≤ every value in large.',
    'If large is now bigger, move its smallest back to small.',
    'findMedian: small\'s top if the sizes differ, otherwise the average of both tops.',
  ],
  time: 'addNum O(log n), findMedian O(1)',
  space: 'O(n)',
  concepts: ['heap'],
  pitfalls: [
    'Python only has a min-heap. Negate values on the way into `small` and on the way out.',
    'Routing every number through small and then into large is what guarantees the halves stay correctly ordered.',
  ],
  code: `import heapq

class MedianFinder:
    def __init__(self):
        self.small = []   # max-heap (negated): lower half
        self.large = []   # min-heap: upper half

    def addNum(self, num):
        heapq.heappush(self.small, -num)
        heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def findMedian(self):
        if len(self.small) > len(self.large):
            return -self.small[0]
        return (-self.small[0] + self.large[0]) / 2`,
  examples: [{ label: 'Stream', input: { nums: [5, 15, 1, 3, 8, 7] } }, { label: 'Sorted input', input: { nums: [1, 2, 3, 4, 5] } }],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 9)
    const { frames, push } = recorder()
    const small: number[] = [] // negated
    const large: number[] = []
    const medians: string[] = []
    const snap = (note: string, line: number, i?: number) =>
      push({
        note, line,
        array: { label: 'stream', values: nums, tones: Object.fromEntries(nums.flatMap((_, k): [number, Tone][] => (i === undefined || k > i ? [] : [[k, k < i ? 'muted' : 'active']]))) },
        trees: [heapTree(small.map((x) => -x), 'small: max-heap (lower half)', small.length ? { 0: 'active' } : {}), heapTree([...large], 'large: min-heap (upper half)', large.length ? { 0: 'compare' } : {})],
        aux: [{ kind: 'list', label: 'median after each add', items: medians }],
        vars: { 'len(small)': small.length, 'len(large)': large.length },
      })
    nums.forEach((num, i) => {
      heappush(small, -num, lt)
      snap(`addNum(${num}): push it into small first.`, 9, i)
      const moved = -heappop(small, lt)
      heappush(large, moved, lt)
      snap(`Move small's largest (${moved}) over to large. Now everything in small ≤ everything in large.`, 10, i)
      if (large.length > small.length) {
        const back = heappop(large, lt)
        heappush(small, -back, lt)
        snap(`large has more items, so move its smallest (${back}) back to small.`, 12, i)
      }
      const med = small.length > large.length ? -small[0] : (-small[0] + large[0]) / 2
      medians.push(String(med))
      snap(small.length > large.length ? `Odd count: the median is small's top, ${med}.` : `Even count: the median is (${-small[0]} + ${large[0]}) / 2 = ${med}.`, small.length > large.length ? 16 : 17, i)
    })
    frames[frames.length - 1].vars = { result: medians[medians.length - 1] }
    return frames
  },
}
