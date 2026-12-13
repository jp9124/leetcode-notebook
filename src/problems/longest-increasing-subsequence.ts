import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const lengthOfLIS: Problem = {
  id: 300,
  slug: 'longest-increasing-subsequence',
  title: 'Longest Increasing Subsequence',
  difficulty: 'Medium',
  category: 'Dynamic Programming',
  prompt: 'Given `nums`, return the length of the longest strictly increasing subsequence (elements kept in their original order, but not necessarily adjacent).',
  intuition: 'Let dp[i] = the length of the longest increasing subsequence that ends at nums[i]. Any earlier j with a smaller value can be extended by nums[i], so dp[i] = 1 + max(dp[j]) over those j. The answer is the largest dp value.',
  steps: [
    'dp[i] = 1 for all i (each element alone).',
    'For each i, look at every j < i. If nums[j] < nums[i], then dp[i] = max(dp[i], dp[j] + 1).',
    'Return max(dp).',
  ],
  time: 'O(n²)',
  space: 'O(n)',
  concepts: ['dynamic-programming', 'min-max'],
  pitfalls: [
    'The answer is max(dp), not dp[-1]: the best subsequence might not end at the last element.',
    'Follow-up: O(n log n) with "patience sorting". Keep a `tails` list and binary-search (bisect_left) where each number goes.',
  ],
  code: `def lengthOfLIS(nums):
    dp = [1] * len(nums)   # LIS ending at i
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`,
  examples: [
    { label: 'Classic', input: { nums: [10, 9, 2, 5, 3, 7, 101, 18] } },
    { label: 'Zigzag', input: { nums: [0, 1, 0, 3, 2, 3] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 10)
    const { frames, push } = recorder()
    const dp = nums.map(() => 1)
    const row = (hot?: number) => ({ kind: 'row' as const, label: 'dp[i] = LIS ending at i', values: dp, hot })
    push({ note: 'Every element alone is an increasing subsequence of length 1.', line: 2, array: { values: nums }, aux: [row()] })
    for (let i = 0; i < nums.length; i++) {
      for (let j = 0; j < i; j++) {
        const ok = nums[j] < nums[i]
        const tones: Record<number, Tone> = { [i]: 'active', [j]: ok ? 'compare' : 'muted' }
        if (ok && dp[j] + 1 > dp[i]) {
          dp[i] = dp[j] + 1
          push({ note: `${nums[j]} < ${nums[i]}: extend the run ending at ${j}. dp[${i}] = ${dp[j]} + 1 = ${dp[i]}.`, line: 6, array: { values: nums, tones: { ...tones, [j]: 'found' }, pointers: { j, i } }, aux: [row(i)] })
        } else push({ note: ok ? `${nums[j]} < ${nums[i]}, but dp[${j}] + 1 = ${dp[j] + 1} doesn't beat ${dp[i]}.` : `${nums[j]} ≥ ${nums[i]}: can't come before it.`, line: 5, array: { values: nums, tones, pointers: { j, i } }, aux: [row()] })
      }
    }
    const best = Math.max(...dp)
    push({ note: `max(dp) = ${best}.`, line: 7, array: { values: nums }, aux: [row(dp.indexOf(best))], vars: { result: best } })
    return frames
  },
}
