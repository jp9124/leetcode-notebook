import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'
import { heappop, heappush, heapTree, tupleLt } from '../viz/heap'

export const kSmallestPairs: Problem = {
  id: 373,
  slug: 'find-k-pairs-with-smallest-sums',
  title: 'Find K Pairs with Smallest Sums',
  difficulty: 'Medium',
  category: 'Heap',
  prompt: 'Given two sorted arrays nums1 and nums2 and an integer k, return the k pairs (u, v), with u from nums1 and v from nums2, that have the smallest sums.',
  intuition: 'Picture a grid where cell (i, j) holds nums1[i] + nums2[j]. Both arrays are sorted, so the sums increase along every row and down every column. Treat each row as a sorted list and merge the rows with a heap, like merging k sorted lists. Seed the heap with the first cell of each row. Each time you pop (i, j), push its right neighbour (i, j + 1).',
  steps: ['Push (nums1[i] + nums2[0], i, 0) for the first min(k, len(nums1)) rows.', 'Pop the smallest (s, i, j) and record [nums1[i], nums2[j]].', 'If j + 1 is in range, push (nums1[i] + nums2[j + 1], i, j + 1).', 'Stop after k pairs.'],
  time: 'O(k log k)',
  space: 'O(k)',
  concepts: ['heap'],
  pitfalls: ['Generating all n·m pairs is too slow. The heap never holds more than k candidates.', 'Seeding only rows (and moving right) means each cell enters the heap at most once, so you don\'t need a visited set.'],
  code: `import heapq

def kSmallestPairs(nums1, nums2, k):
    heap = [(nums1[i] + nums2[0], i, 0) for i in range(min(k, len(nums1)))]
    heapq.heapify(heap)
    res = []
    while heap and len(res) < k:
        s, i, j = heapq.heappop(heap)
        res.append([nums1[i], nums2[j]])
        if j + 1 < len(nums2):
            heapq.heappush(heap, (nums1[i] + nums2[j + 1], i, j + 1))
    return res`,
  examples: [
    { label: 'k = 3', input: { nums1: [1, 7, 11], nums2: [2, 4, 6], k: 3 } },
    { label: 'Duplicates', input: { nums1: [1, 1, 2], nums2: [1, 2, 3], k: 2 } },
    { label: 'k = 5', input: { nums1: [1, 2, 4], nums2: [1, 3, 5, 9], k: 5 } },
  ],
  visualize(input) {
    const a = numArray(input, 'nums1', 1, 6), b = numArray(input, 'nums2', 1, 7)
    const k = integer(input, 'k', 1, 20)
    if (a.some((x, i) => i && x < a[i - 1]) || b.some((x, i) => i && x < b[i - 1])) throw new Error('both arrays must be sorted')
    const { frames, push } = recorder()
    const heap: number[][] = []
    for (let i = 0; i < Math.min(k, a.length); i++) heappush(heap, [a[i] + b[0], i, 0], tupleLt)
    const res: number[][] = []
    const taken = new Set<string>()
    const snap = (note: string, line: number, cur?: string) => {
      const tones: Record<string, Tone> = {}
      taken.forEach((key) => (tones[key] = 'found'))
      heap.forEach(([, i, j]) => (tones[`${i},${j}`] = 'compare'))
      if (cur) tones[cur] = 'active'
      push({ note, line, grids: [{ label: 'sum grid (rows: nums1, columns: nums2)', cells: a.map((x) => b.map((y) => x + y)), tones, rowHead: a, colHead: b }], trees: [heapTree(heap.map(([s, i, j]) => `${s} (${i},${j})`), 'min-heap of candidates')], aux: [{ kind: 'list', label: 'res', items: res.map((p) => `[${p.join(',')}]`) }] })
    }
    snap('Seed the heap with the first cell of each row. Rows only grow to the right.', 5)
    while (heap.length && res.length < k) {
      const [s, i, j] = heappop(heap, tupleLt)
      res.push([a[i], b[j]])
      taken.add(`${i},${j}`)
      if (j + 1 < b.length) heappush(heap, [a[i] + b[j + 1], i, j + 1], tupleLt)
      snap(`Pop the smallest sum, ${s} = ${a[i]} + ${b[j]}.${j + 1 < b.length ? ` Push its right neighbour (${i}, ${j + 1}).` : ' That was the end of its row.'}`, j + 1 < b.length ? 11 : 9, `${i},${j}`)
    }
    snap(`${res.length} pair${res.length === 1 ? '' : 's'} found.`, 12)
    frames[frames.length - 1].vars = { result: JSON.stringify(res) }
    return frames
  },
}
