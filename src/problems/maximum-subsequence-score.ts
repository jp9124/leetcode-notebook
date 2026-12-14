import type { ArrayState, Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'
import { heappop, heappush, heapTree, numLt } from '../viz/heap'

export const maxScore: Problem = {
  id: 2542,
  slug: 'maximum-subsequence-score',
  title: 'Maximum Subsequence Score',
  difficulty: 'Medium',
  category: 'Heap / Priority Queue',
  prompt: 'Choose k indices. Their score is (sum of the chosen `nums1` values) × (minimum of the chosen `nums2` values). Return the maximum possible score.',
  intuition: 'Fix which index supplies the minimum of nums2. Sort the pairs by nums2, largest first. When you reach pair i, every pair seen so far has nums2 ≥ b_i, so if b_i is the minimum you can pick any k of those pairs. Pick the k largest nums1 values. A min-heap of size k keeps exactly those and their running sum: push the new value and, if the heap grows past k, pop the smallest.',
  steps: ['Sort the pairs (a, b) by b, descending.', 'Push a and add it to the total. If the heap holds more than k, pop the smallest and subtract it.', 'Once the heap holds exactly k, try total × b (b is the minimum so far).'],
  time: 'O(n log n)',
  space: 'O(n)',
  concepts: ['heap', 'sorting', 'greedy'],
  pitfalls: ['Push the current a before evaluating, because the current pair must be in the selection for b to be the minimum. Even if a is popped right away, the score total × b is still a lower bound on a real selection whose minimum is at least b, so the answer stays correct.'],
  code: `import heapq

def maxScore(nums1, nums2, k):
    pairs = sorted(zip(nums1, nums2), key=lambda p: -p[1])   # biggest multiplier first
    heap, total, best = [], 0, 0
    for a, b in pairs:
        heapq.heappush(heap, a)
        total += a
        if len(heap) > k:
            total -= heapq.heappop(heap)   # drop the smallest nums1 value
        if len(heap) == k:
            best = max(best, total * b)    # b is the min nums2 among the chosen
    return best`,
  examples: [
    { label: 'k = 3', input: { nums1: [1, 3, 3, 2], nums2: [2, 1, 3, 4], k: 3 } },
    { label: 'k = 1', input: { nums1: [4, 2, 3, 1, 1], nums2: [7, 5, 10, 9, 6], k: 1 } },
  ],
  visualize(input) {
    const n1 = numArray(input, 'nums1', 1, 9), n2 = numArray(input, 'nums2', 1, 9)
    if (n1.length !== n2.length) throw new Error('"nums1" and "nums2" must be the same length')
    const k = integer(input, 'k', 1, n1.length)
    const { frames, push } = recorder()
    const pairs = n1.map((a, i) => [a, n2[i]]).sort((p, q) => q[1] - p[1])
    const heap: number[] = []
    let total = 0, best = 0
    const arrs = (i: number): ArrayState[] => {
      const tones: Record<number, Tone> = {}
      for (let j = 0; j < pairs.length; j++) tones[j] = j === i ? 'active' : j < i ? 'compare' : 'muted'
      return [{ label: 'nums1 (sorted by nums2 ↓)', values: pairs.map((p) => p[0]), tones, pointers: i >= 0 ? { i } : {} }, { label: 'nums2 ↓', values: pairs.map((p) => p[1]), tones }]
    }
    push({ note: 'Sort the pairs by nums2, largest first. Each nums2 in turn becomes the candidate minimum.', line: 4, arrays: arrs(-1), trees: [heapTree(heap, `min-heap (keeps the k = ${k} largest nums1)`)], vars: { total, best } })
    pairs.forEach(([a, b], i) => {
      heappush(heap, a, numLt); total += a
      push({ note: `Push ${a}. total = ${total}.`, line: 8, arrays: arrs(i), trees: [heapTree(heap, 'min-heap', { [heap.indexOf(a)]: 'active' })], vars: { total, best } })
      if (heap.length > k) {
        const x = heappop(heap, numLt); total -= x
        push({ note: `More than ${k} values, so drop the smallest, ${x}. total = ${total}.`, line: 10, arrays: arrs(i), trees: [heapTree(heap, 'min-heap')], vars: { total, best } })
      }
      if (heap.length === k) {
        const cand = total * b, better = cand > best
        best = Math.max(best, cand)
        push({ note: `With ${b} as the minimum: ${total} × ${b} = ${cand}${better ? '. A new best.' : `, which doesn't beat ${best}.`}`, line: 12, arrays: arrs(i), trees: [heapTree(heap, 'min-heap', Object.fromEntries(heap.map((_, j) => [j, 'found'])))], vars: { total, best } })
      }
    })
    frames[frames.length - 1].vars = { best, result: best }
    return frames
  },
}
