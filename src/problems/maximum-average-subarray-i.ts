import type { ArrayState, Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const findMaxAverage: Problem = {
  id: 643,
  slug: 'maximum-average-subarray-i',
  title: 'Maximum Average Subarray I',
  difficulty: 'Easy',
  category: 'Sliding Window',
  prompt: 'Find the contiguous subarray of length `k` with the largest average, and return that average.',
  intuition: 'Every window has the same length, so the largest average belongs to the largest sum. Sum the first k numbers once. Then slide the window one step at a time: add the number entering on the right and subtract the one leaving on the left. Each slide costs O(1) instead of re-summing k numbers.',
  steps: ['window = sum of the first k numbers. best = window.', 'For each i from k on: window += nums[i] − nums[i − k], and update best.', 'Return best / k.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['sliding-window'],
  pitfalls: ['Divide once at the end, not inside the loop. Comparing sums is exact, while averages are floats.'],
  code: `def findMaxAverage(nums, k):
    window = sum(nums[:k])
    best = window
    for i in range(k, len(nums)):
        window += nums[i] - nums[i - k]    # slide: add the new, drop the old
        best = max(best, window)
    return best / k`,
  examples: [
    { label: 'Classic', input: { nums: [1, 12, -5, -6, 50, 3], k: 4 } },
    { label: 'k = 1', input: { nums: [5, -2, 7, 1], k: 1 } },
  ],
  visualize(input) {
    const a = numArray(input, 'nums', 1, 14), k = integer(input, 'k', 1, a.length)
    const { frames, push } = recorder()
    let window = a.slice(0, k).reduce((x, y) => x + y, 0), best = window
    let bestAt: [number, number] = [0, k - 1]
    const view = (lo: number, hi: number, leaving?: number): ArrayState => ({ values: a, window: [lo, hi], tones: { ...(leaving !== undefined ? { [leaving]: 'bad' } : {}), [hi]: 'active' } })
    push({ note: `Sum the first ${k}: window = ${window}.`, line: 2, array: view(0, k - 1), vars: { window, best } })
    for (let i = k; i < a.length; i++) {
      window += a[i] - a[i - k]
      push({ note: `Slide: add ${a[i]}, drop ${a[i - k]}, so window = ${window}.`, line: 5, array: view(i - k + 1, i, i - k), vars: { window, best } })
      if (window > best) { best = window; bestAt = [i - k + 1, i]; push({ note: `New best sum: ${best}.`, line: 6, array: { values: a, window: bestAt, tones: { [i]: 'found' } }, vars: { window, best } }) }
    }
    push({ note: `Best sum ${best} / ${k} = ${best / k}.`, line: 7, array: { values: a, window: bestAt, tones: Object.fromEntries(a.map((_, j) => [j, j >= bestAt[0] && j <= bestAt[1] ? 'found' : 'muted'])) as ArrayState['tones'] }, vars: { result: best / k } })
    return frames
  },
}
