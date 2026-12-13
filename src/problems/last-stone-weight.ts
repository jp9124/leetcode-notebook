import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'
import { heapify, heappop, heappush, heapTree, numLt } from '../viz/heap'

export const lastStoneWeight: Problem = {
  id: 1046,
  slug: 'last-stone-weight',
  title: 'Last Stone Weight',
  difficulty: 'Easy',
  category: 'Heap / Priority Queue',
  prompt: 'Repeatedly smash the two heaviest stones together. Equal weights both vanish; otherwise the smaller stone is destroyed and the larger one loses its weight. Return the weight of the last stone left, or 0 if none is.',
  intuition: '"Repeatedly take the two largest" is a job for a max-heap. Python\'s heapq is a min-heap, so store negated weights.',
  steps: ['Push −w for every stone.', 'Pop the two heaviest. If they differ, push back the difference.', 'Return what is left (or 0).'],
  time: 'O(n log n)',
  space: 'O(n)',
  concepts: ['heap'],
  pitfalls: ['Remember to negate both when pushing and when popping.'],
  code: `import heapq

def lastStoneWeight(stones):
    heap = [-s for s in stones]          # max-heap via negation
    heapq.heapify(heap)
    while len(heap) > 1:
        a = -heapq.heappop(heap)         # heaviest
        b = -heapq.heappop(heap)         # second heaviest
        if a != b:
            heapq.heappush(heap, -(a - b))
    return -heap[0] if heap else 0`,
  examples: [{ label: 'Classic', input: { stones: [2, 7, 4, 1, 8, 1] } }, { label: 'All vanish', input: { stones: [3, 3, 5, 5] } }],
  visualize(input) {
    const stones = numArray(input, 'stones', 1, 10)
    const { frames, push } = recorder()
    const h = stones.map((s) => -s)
    const snap = (note: string, line: number) => push({ note, line, trees: [heapTree(h.map((x) => -x), 'max-heap (shown as real weights)', h.length ? { 0: 'active' } : {})] })
    heapify(h, numLt)
    snap('Max-heap of the stones (stored negated).', 5)
    while (h.length > 1) {
      const a = -heappop(h, numLt), b = -heappop(h, numLt)
      if (a !== b) { heappush(h, -(a - b), numLt); snap(`Smash ${a} and ${b}: ${a - b} is left, so push it back.`, 10) }
      else snap(`Smash ${a} and ${b}: equal, so both vanish.`, 9)
    }
    const ans = h.length ? -h[0] : 0
    snap(h.length ? `One stone left: ${ans}.` : 'No stones left: 0.', 11)
    frames[frames.length - 1].vars = { result: ans }
    return frames
  },
}
