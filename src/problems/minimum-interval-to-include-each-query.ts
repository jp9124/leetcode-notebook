import type { Problem, Tone } from '../types'
import { intervalList, numArray, recorder } from '../viz/helpers'
import { heapTree, heappop, heappush, tupleLt } from '../viz/heap'

export const minInterval: Problem = {
  id: 1851,
  slug: 'minimum-interval-to-include-each-query',
  title: 'Minimum Interval to Include Each Query',
  difficulty: 'Hard',
  category: 'Intervals',
  prompt: 'For each query q, return the size (right − left + 1) of the smallest interval with left ≤ q ≤ right, or −1 if there is none.',
  intuition: 'Answer the queries in sorted order, an offline sweep. As q grows, push every interval that has started (left ≤ q) onto a min-heap keyed by size. Then pop from the top any interval that ended before q. Since q only increases, a popped interval would never help a later query either. The top of the heap is then the smallest interval covering q.',
  steps: ['Sort the intervals by left and the queries by value.', 'For each q: push the intervals with left ≤ q as (size, right).', 'Pop while the top\'s right < q.', 'The answer is the top\'s size, or −1. Map the answers back to the original query order.'],
  time: 'O(n log n + q log q)',
  space: 'O(n + q)',
  concepts: ['heap', 'intervals', 'sorting'],
  pitfalls: ['Only the top of the heap has to be valid. Stale intervals deeper in the heap can wait.', 'Return the answers in the original query order.'],
  code: `import heapq

def minInterval(intervals, queries):
    intervals.sort()
    heap, res, i = [], {}, 0
    for q in sorted(queries):
        while i < len(intervals) and intervals[i][0] <= q:
            l, r = intervals[i]
            heapq.heappush(heap, (r - l + 1, r))
            i += 1
        while heap and heap[0][1] < q:
            heapq.heappop(heap)        # ends before q, so useless from now on
        res[q] = heap[0][0] if heap else -1
    return [res[q] for q in queries]`,
  examples: [{ label: 'Classic', input: { intervals: [[1, 4], [2, 4], [3, 6], [4, 4]], queries: [2, 3, 4, 5] } }, { label: 'Gaps', input: { intervals: [[2, 3], [2, 5], [1, 8], [20, 25]], queries: [2, 19, 5, 22] } }],
  visualize(input) {
    const iv = intervalList(input, 'intervals', 1, 7).sort((a, b) => a[0] - b[0] || a[1] - b[1])
    const qs = numArray(input, 'queries', 1, 6)
    if (qs.some((q) => q < 0 || q > 40)) throw new Error('queries must be 0..40')
    const heap: number[][] = []
    const res = new Map<number, number>()
    let i = 0
    const { frames, push } = recorder()
    const snap = (note: string, line: number, q?: number) => {
      const tones: Record<number, Tone> = {}
      iv.forEach((_, k) => (tones[k] = k < i ? 'muted' : 'compare'))
      heap.forEach(([, r, k]) => (tones[k] = r < (q ?? -1) ? 'bad' : 'active'))
      if (heap.length) tones[heap[0][2]] = 'found'
      const tags: Record<number, string> = {}
      if (q !== undefined) tags[iv.length] = `q = ${q}`
      push({ note, line, intervals: [{ label: 'intervals (sorted) and the current query', items: [...iv, ...(q !== undefined ? [[q, q] as [number, number]] : [])], tones: { ...tones, ...(q !== undefined ? { [iv.length]: 'bad' as Tone } : {}) }, tags }], trees: [heapTree(heap.map(([s, r]) => `${s}:${r}`), 'min-heap (size:right)')], aux: [{ kind: 'map', label: 'answers', entries: [...res].map(([k, v]) => [String(k), v] as [string, number]) }] })
    }
    snap('Sort the intervals by start, then sweep the queries in increasing order.', 6)
    for (const q of [...new Set(qs)].sort((a, b) => a - b)) {
      while (i < iv.length && iv[i][0] <= q) { heappush(heap, [iv[i][1] - iv[i][0] + 1, iv[i][1], i], tupleLt); i++ }
      snap(`q = ${q}: push every interval that starts at or before ${q}.`, 10, q)
      let dropped = 0
      while (heap.length && heap[0][1] < q) { heappop(heap, tupleLt); dropped++ }
      res.set(q, heap.length ? heap[0][0] : -1)
      snap(`${dropped ? `Drop ${dropped} interval${dropped > 1 ? 's' : ''} that ended before ${q}. ` : ''}Answer for ${q}: ${res.get(q)}.`, 13, q)
    }
    const out = qs.map((q) => res.get(q)!)
    snap(`Back in the original query order: [${out.join(', ')}].`, 14)
    frames[frames.length - 1].vars = { result: `[${out.join(', ')}]` }
    return frames
  },
}
