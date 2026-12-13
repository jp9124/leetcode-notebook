import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const maxProfit: Problem = {
  id: 121,
  slug: 'best-time-to-buy-and-sell-stock',
  title: 'Best Time to Buy and Sell Stock',
  difficulty: 'Easy',
  category: 'Array',
  prompt: '`prices[i]` is a stock\'s price on day i. Choose one day to buy and a later day to sell. Return the maximum profit, or 0 if no profit is possible.',
  intuition: 'If you sell on day i, the best buy day is the cheapest day before it. So sweep left to right and carry the lowest price seen so far. Each day, the profit for selling today is `price − lowest`, and the answer is the largest of those.',
  steps: [
    'Start with `lowest = prices[0]` and `best = 0`.',
    'For each later price, update `lowest` if today is cheaper.',
    'Compute today\'s profit `p − lowest` and keep the maximum.',
  ],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['min-max', 'dynamic-programming'],
  pitfalls: ['Selling has to come after buying. Pairing the global min with the global max fails when the max comes first.'],
  code: `def maxProfit(prices):
    lowest = prices[0]
    best = 0
    for p in prices[1:]:
        lowest = min(lowest, p)
        best = max(best, p - lowest)
    return best`,
  examples: [
    { label: 'Classic', input: { prices: [7, 1, 5, 3, 6, 4] } },
    { label: 'Falling', input: { prices: [7, 6, 4, 3, 1] } },
    { label: 'New low later', input: { prices: [3, 8, 2, 5, 1, 7] } },
  ],
  visualize(input) {
    const prices = numArray(input, 'prices', 1)
    if (prices.some((p) => p < 0)) throw new Error('prices must be non-negative')
    const { frames, push } = recorder()
    let lo = 0
    let best = 0
    let bestPair: [number, number] | null = null
    const arr = (i: number, extra: Record<number, any> = {}) => ({
      values: prices, bars: true,
      tones: { ...(bestPair ? { [bestPair[0]]: 'found', [bestPair[1]]: 'found' } : {}), [lo]: 'compare', ...extra },
      pointers: { buy: lo, ...(i > 0 ? { day: i } : {}) },
    })
    push({ note: `Buy candidate starts at day 0 (price ${prices[0]}). Best profit = 0.`, line: 2, array: arr(0), vars: { lowest: prices[0], best } })
    for (let i = 1; i < prices.length; i++) {
      const p = prices[i]
      push({ note: `Day ${i}: price ${p}.`, line: 4, array: arr(i, { [i]: 'active' }), vars: { p, lowest: prices[lo], best } })
      if (p < prices[lo]) {
        lo = i
        push({ note: `${p} is the cheapest so far, so it becomes the new buy day.`, line: 5, array: arr(i), vars: { p, lowest: p, best } })
      } else push({ note: `${p} ≥ lowest (${prices[lo]}), so the buy day stays the same.`, line: 5, array: arr(i, { [i]: 'active' }), vars: { p, lowest: prices[lo], best } })
      const profit = p - prices[lo]
      if (profit > best) {
        best = profit
        bestPair = [lo, i]
        push({ note: `Selling today earns ${p} − ${prices[lo]} = ${profit}, a new best!`, line: 6, array: arr(i), vars: { p, lowest: prices[lo], best } })
      } else push({ note: `Profit today ${profit} doesn't beat ${best}.`, line: 6, array: arr(i, { [i]: 'active' }), vars: { p, lowest: prices[lo], best } })
    }
    push({ note: `Maximum profit: ${best}.`, line: 7, array: { values: prices, bars: true, tones: bestPair ? { [bestPair[0]]: 'found', [bestPair[1]]: 'found' } : {} }, vars: { result: best } })
    return frames
  },
}
