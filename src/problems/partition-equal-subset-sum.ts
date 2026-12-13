import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const canPartition: Problem = {
  id: 416,
  slug: 'partition-equal-subset-sum',
  title: 'Partition Equal Subset Sum',
  difficulty: 'Medium',
  category: '1-D Dynamic Programming',
  prompt: 'Can the array be split into two subsets with equal sums?',
  intuition: 'Two equal halves means some subset sums to total / 2. This is 0/1 knapsack on reachable sums: dp[s] says whether some subset of the numbers seen so far adds up to s. Each number x makes s reachable if s − x already was. Loop s downward so that x is only used once.',
  steps: ['An odd total → False.', 'dp[0] = True.', 'For each x, for s from target down to x: dp[s] |= dp[s − x].', 'Return dp[target].'],
  time: 'O(n · target)',
  space: 'O(target)',
  concepts: ['dynamic-programming'],
  pitfalls: ['Looping s upward would reuse the same x several times, which turns the problem into unbounded knapsack.'],
  code: `def canPartition(nums):
    total = sum(nums)
    if total % 2:
        return False
    target = total // 2
    dp = [True] + [False] * target     # dp[s]: some subset sums to s
    for x in nums:
        for s in range(target, x - 1, -1):   # downward: use x once
            dp[s] = dp[s] or dp[s - x]
    return dp[target]`,
  examples: [{ label: 'Yes', input: { nums: [1, 5, 11, 5] } }, { label: 'No', input: { nums: [1, 2, 3, 5] } }, { label: 'Mixed', input: { nums: [3, 1, 4, 2, 2] } }],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 8)
    if (nums.some((x) => x < 1)) throw new Error('nums must be positive')
    const total = nums.reduce((a, b) => a + b, 0)
    if (total > 40) throw new Error('keep the sum ≤ 40 so that the table fits')
    const { frames, push } = recorder()
    if (total % 2) { push({ note: `The total ${total} is odd, so it can't be split evenly.`, line: 4, array: { values: nums }, vars: { result: 'False' } }); return frames }
    const target = total / 2
    const dp = [true, ...Array(target).fill(false)]
    const snap = (note: string, line: number, i: number | undefined, fresh: number[] = []) => push({ note, line, arrays: [{ label: 'nums', values: nums, tones: i !== undefined ? { [i]: 'active' } : {} }, { label: `dp[s] for s = 0..${target}`, values: dp.map((b) => (b ? '✓' : '·')), tones: Object.fromEntries([...dp.map((b, s) => [s, b ? 'found' : 'muted'] as [number, Tone]), ...fresh.map((s) => [s, 'active'] as [number, Tone])]) }], vars: { target } })
    snap(`Total ${total}, so look for a subset that sums to ${target}. The empty set makes 0.`, 6, undefined)
    nums.forEach((x, i) => {
      const fresh: number[] = []
      for (let s = target; s >= x; s--) if (!dp[s] && dp[s - x]) { dp[s] = true; fresh.push(s) }
      snap(fresh.length ? `Adding ${x} to sums we could already make gives new sums ${[...fresh].reverse().join(', ')}.` : `${x} adds no new reachable sums.`, 9, i, fresh)
    })
    snap(dp[target] ? `${target} is reachable, so the array can be split.` : `${target} is never reachable.`, 10, undefined)
    frames[frames.length - 1].vars = { result: dp[target] ? 'True' : 'False' }
    return frames
  },
}
