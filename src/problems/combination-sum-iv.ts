import type { Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const combinationSum4: Problem = {
  id: 377,
  slug: 'combination-sum-iv',
  title: 'Combination Sum IV',
  difficulty: 'Medium',
  category: 'Dynamic Programming',
  prompt: 'Given distinct positive integers `nums` and a `target`, return how many ordered sequences of numbers from nums (with reuse) sum to target. (1,2) and (2,1) count separately.',
  intuition: 'Count by the last number placed. Every sequence summing to t ends with some n, and what comes before it is any sequence summing to t − n. So dp[t] = the sum of dp[t − n] over every n ≤ t. That looks like Coin Change, but the target loop is on the outside, so different orders count separately.',
  steps: [
    'dp[0] = 1 (the empty sequence).',
    'For t = 1..target, for each n ≤ t: dp[t] += dp[t − n].',
    'Answer: dp[target].',
  ],
  time: 'O(target × len(nums))',
  space: 'O(target)',
  concepts: ['dynamic-programming'],
  pitfalls: ['Swap the loops (nums outside, t inside) and you count combinations instead: Coin Change II, where order doesn\'t matter.'],
  code: `def combinationSum4(nums, target):
    dp = [1] + [0] * target   # dp[t] = orderings that sum to t
    for t in range(1, target + 1):
        for n in nums:
            if n <= t:
                dp[t] += dp[t - n]
    return dp[target]`,
  examples: [{ label: 'Classic', input: { nums: [1, 2, 3], target: 4 } }, { label: 'Sparse', input: { nums: [2, 5], target: 9 } }],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 4)
    if (nums.some((x) => !Number.isInteger(x) || x < 1)) throw new Error('nums must be positive integers')
    const target = integer(input, 'target', 1, 15)
    const { frames, push } = recorder()
    const dp = [1, ...Array(target).fill(0)]
    const row = (hot?: number) => ({ kind: 'row' as const, label: 'dp[t] = ordered ways to reach t', values: dp, hot })
    push({ note: 'dp[0] = 1: one way to make 0 (use nothing).', line: 2, aux: [row(0)], vars: { nums: `[${nums.join(', ')}]` } })
    for (let t = 1; t <= target; t++) {
      for (const n of nums) {
        if (n > t) continue
        dp[t] += dp[t - n]
        push({ note: `Sequences ending in ${n}: each of the dp[${t - n}] = ${dp[t - n]} ways to make ${t - n}, plus a ${n}. dp[${t}] is now ${dp[t]}.`, line: 6, aux: [row(t)], vars: { t, n } })
      }
    }
    push({ note: `${dp[target]} ordered sequences sum to ${target}.`, line: 7, aux: [row(target)], vars: { result: dp[target] } })
    return frames
  },
}
