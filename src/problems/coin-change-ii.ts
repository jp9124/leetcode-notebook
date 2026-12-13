import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const change: Problem = {
  id: 518,
  slug: 'coin-change-ii',
  title: 'Coin Change II',
  difficulty: 'Medium',
  category: '2-D Dynamic Programming',
  prompt: 'Return the number of combinations of coins that add up to `amount`. You have an unlimited supply of each coin.',
  intuition: 'To count combinations and not orderings, decide on the coins one at a time. With the coin loop on the outside, dp[a] after processing coin c counts the ways to make a using only the coins up to c. Each way either uses no c (the old dp[a]) or uses at least one c (dp[a − c] in the current pass). Looping a upward lets c be used again.',
  steps: ['dp[0] = 1 (the empty combination).', 'For each coin c, for a from c to amount: dp[a] += dp[a − c].', 'Return dp[amount].'],
  time: 'O(len(coins) · amount)',
  space: 'O(amount)',
  concepts: ['dynamic-programming'],
  pitfalls: ['Putting the amount loop outside counts orderings (1+2 and 2+1 separately). That is Combination Sum IV.'],
  code: `def change(amount, coins):
    dp = [1] + [0] * amount            # dp[a] = ways to make a
    for c in coins:                    # coin loop outside → combinations, not orders
        for a in range(c, amount + 1):
            dp[a] += dp[a - c]
    return dp[amount]`,
  examples: [{ label: '5 from 1,2,5', input: { amount: 5, coins: [1, 2, 5] } }, { label: 'Impossible', input: { amount: 3, coins: [2] } }],
  visualize(input) {
    const amount = integer(input, 'amount', 0, 12)
    const coins = numArray(input, 'coins', 1, 4)
    if (coins.some((c) => c < 1)) throw new Error('coins must be positive')
    const rows: (number | string)[][] = [[1, ...Array(amount).fill(0)]]
    const dp = [...rows[0]] as number[]
    const head: string[] = ['none']
    const { frames, push } = recorder()
    const snap = (note: string, line: number, tones: Record<string, Tone> = {}) => push({ note, line, grids: [{ label: 'dp after each coin (columns = amount)', cells: rows, rowHead: head, colHead: Array.from({ length: amount + 1 }, (_, a) => a), tones }] })
    snap('With no coins, only amount 0 can be made, in exactly one way.', 2)
    coins.forEach((c, k) => {
      rows.push([...dp]); head.push(`+${c}`)
      const r = k + 1
      for (let a = c; a <= amount; a++) {
        dp[a] += dp[a - c]; rows[r][a] = dp[a]
        snap(`Coin ${c}, amount ${a}: ways without it (${rows[r - 1][a]}) + ways ending in a ${c} (dp[${a - c}] = ${dp[a - c]}) = ${dp[a]}.`, 5, { [`${r},${a}`]: 'active', [`${r - 1},${a}`]: 'compare', [`${r},${a - c}`]: 'compare' })
      }
    })
    snap(`${dp[amount]} combination${dp[amount] === 1 ? '' : 's'}.`, 6, { [`${rows.length - 1},${amount}`]: 'found' })
    frames[frames.length - 1].vars = { result: dp[amount] }
    return frames
  },
}
