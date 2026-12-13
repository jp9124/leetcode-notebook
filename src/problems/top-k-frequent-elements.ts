import type { Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const topKFrequent: Problem = {
  id: 347,
  slug: 'top-k-frequent-elements',
  title: 'Top K Frequent Elements',
  difficulty: 'Medium',
  category: 'Heap',
  prompt: 'Return the `k` most frequent elements of `nums`, in any order. Aim for better than O(n log n).',
  intuition: 'Count each value. No value can appear more than n times, so use frequencies as array indices: bucket[f] holds every value that appears exactly f times. Walking the buckets from high to low gives values in order of frequency with no sorting at all: O(n).',
  steps: [
    'count = Counter(nums).',
    'buckets[f] = the list of values seen exactly f times (size n + 1).',
    'Walk f from n down to 1, collecting values until k are gathered.',
  ],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['counter', 'hash-map', 'heap'],
  pitfalls: ['A heap works too: heapq.nlargest(k, count, key=count.get) in O(n log k). Mention both in an interview.'],
  code: `from collections import Counter

def topKFrequent(nums, k):
    count = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]   # index = frequency
    for num, freq in count.items():
        buckets[freq].append(num)
    res = []
    for freq in range(len(buckets) - 1, 0, -1):
        for num in buckets[freq]:
            res.append(num)
            if len(res) == k:
                return res`,
  examples: [
    { label: 'Classic', input: { nums: [1, 1, 1, 2, 2, 3], k: 2 } },
    { label: 'Mixed', input: { nums: [4, 1, -1, 2, -1, 2, 3, 4, 4, 4], k: 3 } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 12)
    const count = new Map<number, number>()
    nums.forEach((x) => count.set(x, (count.get(x) ?? 0) + 1))
    const k = integer(input, 'k', 1, count.size)
    const { frames, push } = recorder()
    const n = nums.length
    const buckets: number[][] = Array.from({ length: n + 1 }, () => [])
    const res: number[] = []
    const map = { kind: 'map' as const, label: 'count', entries: [...count.entries()].map(([a, b]) => [String(a), b] as [string, number]) }
    const row = (hot?: number) => ({ kind: 'row' as const, label: 'buckets[freq]', values: buckets.map((bk) => (bk.length ? bk.join(',') : null)), hot })
    push({ note: 'Count every value.', line: 4, array: { values: nums }, aux: [map] })
    for (const [num, f] of count) {
      buckets[f].push(num)
      push({ note: `${num} appears ${f} time${f > 1 ? 's' : ''}, so it goes into bucket ${f}.`, line: 7, array: { values: nums, tones: Object.fromEntries(nums.map((x, i) => [i, x === num ? 'active' : 'muted'])) }, aux: [{ ...map, hot: String(num) }, row(f)] })
    }
    for (let f = n; f > 0; f--) {
      for (const num of buckets[f]) {
        res.push(num)
        push({ note: `Take ${num} (frequency ${f}).${res.length === k ? ` That's ${k}, so done.` : ''}`, line: 11, aux: [row(f), { kind: 'list', label: 'res', items: res.map(String) }], vars: { k } })
        if (res.length === k) { frames[frames.length - 1].vars = { result: `[${res.join(', ')}]` }; return frames }
      }
    }
    return frames
  },
}
