import type { Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const coinChange: Problem = {
  id: 322,
  slug: 'coin-change',
  title: 'Coin Change',
  difficulty: 'Medium',
  category: 'Dynamic Programming',
  prompt: 'Given coin denominations `coins` (unlimited supply of each) and an `amount`, return the fewest coins that add up to amount, or −1 if it can\'t be done.',
  intuition: 'Taking the biggest coin first fails (coins [1, 3, 4], amount 6: greedy gives 4+1+1, but 3+3 is better). Instead, ask: "If the last coin I use is c, the rest is the best way to make a − c." So dp[a] = 1 + min over coins of dp[a − c]. Build it from 0 upwards.',
  steps: [
    'dp[0] = 0; every other amount starts at ∞ (unreachable).',
    'For each amount a from 1 up, try each coin c ≤ a: dp[a] = min(dp[a], dp[a − c] + 1).',
    'Answer: dp[amount], or −1 if it is still ∞.',
  ],
  time: 'O(amount × len(coins))',
  space: 'O(amount)',
  concepts: ['dynamic-programming', 'min-max'],
  pitfalls: ['Greedy (largest coin first) is wrong. Try the "Greedy fails" example.', 'Use ∞ for unreachable amounts, not 0 or −1, so min() works.'],
  code: `def coinChange(coins, amount):
    dp = [0] + [float('inf')] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] != float('inf') else -1`,
  examples: [
    { label: 'Classic', input: { coins: [1, 2, 5], amount: 11 } },
    { label: 'Greedy fails', input: { coins: [1, 3, 4], amount: 6 } },
    { label: 'Impossible', input: { coins: [2], amount: 3 } },
  ],
  visualize(input) {
    const coins = numArray(input, 'coins', 1, 4)
    if (coins.some((c) => !Number.isInteger(c) || c < 1)) throw new Error('coins must be positive integers')
    const amount = integer(input, 'amount', 0, 15)
    const { frames, push } = recorder()
    const dp: number[] = [0, ...Array(amount).fill(Infinity)]
    const row = (hot?: number) => ({ kind: 'row' as const, label: 'dp[a] = fewest coins for amount a', values: dp.map((v) => (v === Infinity ? '∞' : v)), hot })
    push({ note: '0 coins make amount 0. Everything else starts unreachable (∞).', line: 2, aux: [row(0)], vars: { coins: `[${coins.join(', ')}]` } })
    for (let a = 1; a <= amount; a++) {
      for (const c of coins) {
        if (c > a) continue
        const cand = dp[a - c] + 1
        const better = cand < dp[a]
        if (better) dp[a] = cand
        push({ note: dp[a - c] === Infinity ? `a = ${a}, coin ${c}: ${a - c} is unreachable, so no help.` : `a = ${a}, coin ${c}: dp[${a - c}] + 1 = ${cand}${better ? ` → new best for ${a}` : `, not better than ${dp[a]}`}.`, line: 6, aux: [row(better ? a : a - c)], vars: { a, c } })
      }
    }
    const ans = dp[amount] === Infinity ? -1 : dp[amount]
    push({ note: ans === -1 ? `Amount ${amount} can't be made.` : `Fewest coins for ${amount}: ${ans}.`, line: 7, aux: [row(amount)], vars: { result: ans } })
    return frames
  },
}
