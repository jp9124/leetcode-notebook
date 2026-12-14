import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'

export const numTilings: Problem = {
  id: 790,
  slug: 'domino-and-tromino-tiling',
  title: 'Domino and Tromino Tiling',
  difficulty: 'Medium',
  category: 'DP - 1D',
  prompt: 'Count the ways to tile a 2 × n board with 2 × 1 dominoes and L-shaped trominoes (either can be rotated). Return the count mod 10⁹ + 7.',
  intuition: 'Look at how the right edge of a full tiling can end. It can end in a vertical domino (leaving 2 × (n−1)), two stacked horizontal dominoes (2 × (n−2)), or a run that starts and ends with a tromino and has horizontal dominoes in between (2 ways for each length 3, 4, 5, …). That gives f(n) = f(n−1) + f(n−2) + 2·(f(n−3) + f(n−4) + … + f(0)). Subtracting the same formula for f(n−1) cancels the long sum and leaves f(n) = 2·f(n−1) + f(n−3).',
  steps: ['dp[0] = 1 (the empty board), dp[1] = 1, dp[2] = 2.', 'For i ≥ 3: dp[i] = 2·dp[i−1] + dp[i−3] (mod 10⁹ + 7).', 'Return dp[n].'],
  time: 'O(n)',
  space: 'O(n), or O(1) by keeping the last three values',
  concepts: ['dynamic-programming'],
  pitfalls: ['dp[0] = 1, not 0. There is exactly one way to tile an empty board, and the recurrence depends on it.', 'Take the mod at every step. The counts grow exponentially.'],
  code: `def numTilings(n):
    MOD = 10**9 + 7
    dp = [1, 1, 2] + [0] * max(0, n - 2)   # dp[i] = tilings of a 2 x i board
    for i in range(3, n + 1):
        dp[i] = (2 * dp[i - 1] + dp[i - 3]) % MOD
    return dp[n]`,
  examples: [
    { label: 'n = 3', input: { n: 3 } },
    { label: 'n = 5', input: { n: 5 } },
    { label: 'n = 1', input: { n: 1 } },
  ],
  visualize(input) {
    const n = integer(input, 'n', 1, 20)
    const MOD = 1_000_000_007
    const { frames, push } = recorder()
    const dp = [1, 1, 2, ...new Array(Math.max(0, n - 2)).fill(0)]
    const arr = (tones: Record<number, Tone>) => ({ label: 'dp', values: dp.slice(0, Math.max(n + 1, 3)), tones })
    push({ note: 'Base cases: dp[0] = 1 (the empty board), dp[1] = 1 (one vertical domino), dp[2] = 2 (two vertical or two horizontal).', line: 3, array: arr({ 0: 'found', 1: 'found', 2: 'found' }) })
    for (let i = 3; i <= n; i++) {
      dp[i] = (2 * dp[i - 1] + dp[i - 3]) % MOD
      push({ note: `dp[${i}] = 2 × dp[${i - 1}] + dp[${i - 3}] = 2 × ${dp[i - 1]} + ${dp[i - 3]} = ${dp[i]}.`, line: 5, array: arr({ [i]: 'active', [i - 1]: 'compare', [i - 3]: 'compare' }) })
    }
    push({ note: `${dp[n]} tilings of a 2 × ${n} board.`, line: 6, array: arr({ [n]: 'found' }), vars: { result: dp[n] } })
    return frames
  },
}
