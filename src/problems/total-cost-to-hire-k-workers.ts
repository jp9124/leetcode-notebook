import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'
import { heappop, heappush, heapTree, numLt } from '../viz/heap'

export const totalCost: Problem = {
  id: 2462,
  slug: 'total-cost-to-hire-k-workers',
  title: 'Total Cost to Hire K Workers',
  difficulty: 'Medium',
  category: 'Heap / Priority Queue',
  prompt: 'Run k hiring rounds. Each round, hire the cheapest worker among the first `candidates` and the last `candidates` workers still available (ties go to the lower index). Return the total cost.',
  intuition: 'Only the two ends of the line matter, so keep a min-heap for each end. Each round, compare the two heap tops and hire the cheaper one (the left side wins ties, since its indices are lower). Then refill that heap with the next worker from its side. The pointers i and j mark the boundary of untouched workers, and checking i ≤ j stops the two heaps from taking the same worker.',
  steps: ['Fill the left heap from the front and the right heap from the back, up to `candidates` each, while i ≤ j.', 'Hire the smaller top (the left one on ties) and add its cost.', 'Repeat k times. The refill at the top of each round tops the heaps back up.'],
  time: 'O((k + candidates) log candidates)',
  space: 'O(candidates)',
  concepts: ['heap', 'two-pointers'],
  pitfalls: ['If the windows overlap (2 × candidates ≥ n), the i ≤ j guard keeps any worker from being in both heaps.', 'Ties go to the lower index, so compare with `<=` and take from the left.'],
  code: `import heapq

def totalCost(costs, k, candidates):
    left, right = [], []
    i, j = 0, len(costs) - 1
    total = 0
    for _ in range(k):
        while len(left) < candidates and i <= j:
            heapq.heappush(left, costs[i]); i += 1
        while len(right) < candidates and i <= j:
            heapq.heappush(right, costs[j]); j -= 1
        if not right or (left and left[0] <= right[0]):   # tie goes to the lower index
            total += heapq.heappop(left)
        else:
            total += heapq.heappop(right)
    return total`,
  examples: [
    { label: 'LeetCode 1', input: { costs: [17, 12, 10, 2, 7, 2, 11, 20, 8], k: 3, candidates: 4 } },
    { label: 'Overlap', input: { costs: [1, 2, 4, 1], k: 3, candidates: 3 } },
  ],
  visualize(input) {
    const costs = numArray(input, 'costs', 1, 12)
    const k = integer(input, 'k', 1, costs.length), cand = integer(input, 'candidates', 1, costs.length)
    const { frames, push } = recorder()
    const left: number[] = [], right: number[] = []
    let i = 0, j = costs.length - 1, total = 0
    const hired: number[] = []
    const snap = (note: string, line: number, lt: Record<number, Tone> = {}, rt: Record<number, Tone> = {}) => {
      const tones: Record<number, Tone> = {}
      costs.forEach((_, x) => { tones[x] = x < i || x > j ? 'muted' : 'default' as Tone })
      push({ note, line, array: { label: 'costs', values: costs, tones, pointers: i <= j ? { i, j } : {} }, trees: [heapTree(left, 'left heap', lt), heapTree(right, 'right heap', rt)], aux: [{ kind: 'row', label: 'hired', values: [...hired] }], vars: { total } })
    }
    snap(`Two min-heaps: the first ${cand} and the last ${cand} workers.`, 4)
    for (let r = 0; r < k; r++) {
      let filled = false
      while (left.length < cand && i <= j) { heappush(left, costs[i], numLt); i++; filled = true }
      while (right.length < cand && i <= j) { heappush(right, costs[j], numLt); j--; filled = true }
      if (filled) snap(`Round ${r + 1}: top up both heaps from the untouched middle.`, 11)
      if (!right.length || (left.length && left[0] <= right[0])) {
        const x = heappop(left, numLt); total += x; hired.push(x)
        snap(`Round ${r + 1}: the left top ${x} ≤ ${right.length ? `the right top ${right[0]}` : 'an empty right heap'}, so hire from the left. total = ${total}.`, 13)
      } else {
        const x = heappop(right, numLt); total += x; hired.push(x)
        snap(`Round ${r + 1}: the right top ${x} < ${left.length ? `the left top ${left[0]}` : 'an empty left heap'}, so hire from the right. total = ${total}.`, 15)
      }
    }
    frames[frames.length - 1].vars = { total, result: total }
    return frames
  },
}
