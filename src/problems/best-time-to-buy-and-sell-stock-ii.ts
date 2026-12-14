import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const maxProfitII: Problem = {
  id: 122,
  slug: 'best-time-to-buy-and-sell-stock-ii',
  title: 'Best Time to Buy and Sell Stock II',
  difficulty: 'Medium',
  category: 'Array / String',
  prompt: 'You may buy and sell as many times as you like, holding at most one share at a time. Return the maximum profit.',
  intuition: 'Any profitable trade from day a to day b earns prices[b] − prices[a], which equals the sum of the day-to-day changes in between. Taking only the positive changes is therefore never worse than any set of trades: you are effectively holding during every rise and sitting out every fall.',
  steps: ['profit = 0.', 'For each day i ≥ 1: if prices[i] > prices[i − 1], add the difference.', 'Return profit.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['greedy'],
  pitfalls: ['The greedy doesn\'t describe the real trades, only their total. A long climb is one trade, not many.'],
  code: `def maxProfit(prices):
    profit = 0
    for i in range(1, len(prices)):
        if prices[i] > prices[i - 1]:  # bank every upward step
            profit += prices[i] - prices[i - 1]
    return profit`,
  examples: [
    { label: 'Two trades', input: { prices: [7, 1, 5, 3, 6, 4] } },
    { label: 'One climb', input: { prices: [1, 2, 3, 4, 5] } },
    { label: 'Falling', input: { prices: [7, 6, 4, 3, 1] } },
  ],
  visualize(input) {
    const prices = numArray(input, 'prices', 1, 14)
    const { frames, push } = recorder()
    let profit = 0
    const gains: Record<number, Tone> = {}
    const snap = (note: string, line: number, i: number, t?: Tone) => push({ note, line, array: { values: prices, bars: true, tones: { ...gains, ...(i > 0 && t ? { [i - 1]: 'compare', [i]: t } : {}) }, pointers: i > 0 ? { i } : {} }, vars: { profit } })
    snap('Collect every rise from one day to the next.', 2, 0)
    for (let i = 1; i < prices.length; i++) {
      if (prices[i] > prices[i - 1]) { profit += prices[i] - prices[i - 1]; gains[i] = 'found'; gains[i - 1] = gains[i - 1] ?? 'found'; snap(`${prices[i - 1]} → ${prices[i]}: a rise of ${prices[i] - prices[i - 1]}, so bank it. profit = ${profit}.`, 5, i, 'found') }
      else snap(`${prices[i - 1]} → ${prices[i]}: no rise, so sit this day out.`, 4, i, 'bad')
    }
    snap(`Total profit: ${profit}.`, 6, 0)
    frames[frames.length - 1].vars = { profit, result: profit }
    return frames
  },
}
