import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const minCostClimbingStairs: Problem = {
  id: 746,
  slug: 'min-cost-climbing-stairs',
  title: 'Min Cost Climbing Stairs',
  difficulty: 'Easy',
  category: '1-D Dynamic Programming',
  prompt: '`cost[i]` is the price of stepping off stair i. After paying, you climb 1 or 2 stairs. You may start on stair 0 or 1. Return the minimum cost to reach the top, which is just past the last stair.',
  intuition: 'You can reach step i from step i − 1 (paying cost[i−1]) or from step i − 2 (paying cost[i−2]). Starting is free, so dp[0] = dp[1] = 0. Each dp[i] is the cheaper of those two ways in, and the answer is dp[n].',
  steps: ['dp[0] = dp[1] = 0.', 'dp[i] = min(dp[i−1] + cost[i−1], dp[i−2] + cost[i−2]).', 'Return dp[n].'],
  time: 'O(n)',
  space: 'O(n). Two variables are enough for O(1).',
  concepts: ['dynamic-programming'],
  pitfalls: ['The top is step n, one past the last index.'],
  code: `def minCostClimbingStairs(cost):
    n = len(cost)
    dp = [0] * (n + 1)                 # dp[i] = min cost to stand on step i
    for i in range(2, n + 1):
        dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2])
    return dp[n]`,
  examples: [{ label: 'Short', input: { cost: [10, 15, 20] } }, { label: 'Long', input: { cost: [1, 100, 1, 1, 1, 100, 1, 1, 100, 1] } }],
  visualize(input) {
    const cost = numArray(input, 'cost', 2, 12)
    const n = cost.length
    const dp: (number | string)[] = Array(n + 1).fill('')
    dp[0] = 0; dp[1] = 0
    const { frames, push } = recorder()
    const snap = (note: string, line: number, i?: number) => push({ note, line, arrays: [{ label: 'cost', values: cost, tones: i !== undefined ? { [i - 1]: 'compare', [i - 2]: 'compare' } : {} }, { label: 'dp (n = top)', values: dp, tones: i !== undefined ? { [i]: 'active', [i - 1]: 'compare', [i - 2]: 'compare' } : {} }] })
    snap('Starting on step 0 or 1 is free.', 3)
    for (let i = 2; i <= n; i++) {
      const a = (dp[i - 1] as number) + cost[i - 1], b = (dp[i - 2] as number) + cost[i - 2]
      dp[i] = Math.min(a, b)
      snap(`Step ${i}: from ${i - 1} costs ${dp[i - 1]}+${cost[i - 1]}=${a}, from ${i - 2} costs ${dp[i - 2]}+${cost[i - 2]}=${b}. Take ${dp[i]}.`, 5, i)
    }
    snap(`The top costs ${dp[n]}.`, 6)
    frames[frames.length - 1].vars = { result: dp[n] }
    return frames
  },
}
