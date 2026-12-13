import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const maxProduct: Problem = {
  id: 152,
  slug: 'maximum-product-subarray',
  title: 'Maximum Product Subarray',
  difficulty: 'Medium',
  category: 'Array',
  prompt: 'Given an integer array `nums`, return the largest product of any contiguous non-empty subarray.',
  intuition: 'Like Kadane, but a negative number flips signs: the smallest (most negative) product so far can become the largest after one more negative. So track both the max and the min product ending at the current index. Each step, the new extremes come from three candidates: start fresh at n, extend the max, or extend the min.',
  steps: [
    '`hi` and `lo` = the largest and smallest product of a subarray ending here.',
    'For each n, the candidates are n, hi·n and lo·n.',
    'New hi = max of the candidates, new lo = min. Track the best hi ever seen.',
  ],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['kadane', 'dynamic-programming', 'min-max'],
  pitfalls: [
    'Update hi and lo together, from the old values. Python\'s tuple assignment does that; updating hi first and then using it for lo is a bug.',
    'A zero resets both to 0, and "start fresh at n" recovers on the next element.',
  ],
  code: `def maxProduct(nums):
    best = hi = lo = nums[0]
    for n in nums[1:]:
        candidates = (n, hi * n, lo * n)
        hi, lo = max(candidates), min(candidates)
        best = max(best, hi)
    return best`,
  examples: [
    { label: 'Classic', input: { nums: [2, 3, -2, 4] } },
    { label: 'Two negatives', input: { nums: [-2, 3, -4] } },
    { label: 'With zero', input: { nums: [-2, 0, -1, -3, 2] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 12)
    if (nums.some((x) => Math.abs(x) > 20)) throw new Error('keep values between -20 and 20')
    const { frames, push } = recorder()
    let best = nums[0], hi = nums[0], lo = nums[0]
    push({ note: `Start: best = hi = lo = ${nums[0]}.`, line: 2, array: { values: nums, tones: { 0: 'active' }, pointers: { n: 0 } }, vars: { hi, lo, best } })
    for (let i = 1; i < nums.length; i++) {
      const n = nums[i]
      const c = [n, hi * n, lo * n]
      push({ note: `n = ${n}. Candidates: start fresh ${n}, hi·n = ${c[1]}, lo·n = ${c[2]}.`, line: 4, array: { values: nums, tones: { [i]: 'active' }, pointers: { n: i } }, vars: { hi, lo, best, candidates: `(${c.join(', ')})` } })
      hi = Math.max(...c); lo = Math.min(...c)
      push({ note: `hi = ${hi}, lo = ${lo}.${n < 0 ? ' The negative swapped the roles of the old max and min.' : ''}`, line: 5, array: { values: nums, tones: { [i]: 'active' }, pointers: { n: i } }, vars: { hi, lo, best } })
      const nb = Math.max(best, hi)
      push({ note: nb > best ? `New best: ${nb}.` : `best stays ${best}.`, line: 6, array: { values: nums, tones: { [i]: nb > best ? 'found' : 'compare' }, pointers: { n: i } }, vars: { hi, lo, best: nb } })
      best = nb
    }
    push({ note: `Maximum product = ${best}.`, line: 7, array: { values: nums }, vars: { result: best } })
    return frames
  },
}
