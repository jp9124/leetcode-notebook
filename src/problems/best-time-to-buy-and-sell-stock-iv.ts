import type { Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

const fmt = (x: number) => (x === -Infinity ? '−∞' : x)

export const maxProfitIV: Problem = {
  id: 188,
  slug: 'best-time-to-buy-and-sell-stock-iv',
  title: 'Best Time to Buy and Sell Stock IV',
  difficulty: 'Hard',
  category: 'Multidimensional DP',
  prompt: 'Given an integer k and daily stock prices, return the maximum profit with at most k transactions. You must sell before you buy again.',
  intuition: 'Stock III generalised. buy[t] is the best balance while holding the t-th share, and sell[t] the best balance after selling it. Transaction t can only start from the money left after t − 1 sales, so buy[t] = max(buy[t], sell[t − 1] − p) and sell[t] = max(sell[t], buy[t] + p). Each day, update t = 1 … k in order.',
  steps: ['buy = [−∞] * (k + 1), sell = [0] * (k + 1). sell[0] = 0 means no trades.', 'For each price p, for t from 1 to k: buy[t] = max(buy[t], sell[t − 1] − p), then sell[t] = max(sell[t], buy[t] + p).', 'Return sell[k].'],
  time: 'O(n·k)',
  space: 'O(k)',
  concepts: ['dynamic-programming'],
  pitfalls: ['If k ≥ n / 2, the limit never binds. That case is Stock II (take every rise), which also avoids a huge k × n table.'],
  code: `def maxProfit(k, prices):
    buy = [float('-inf')] * (k + 1)
    sell = [0] * (k + 1)
    for p in prices:
        for t in range(1, k + 1):
            buy[t] = max(buy[t], sell[t - 1] - p)
            sell[t] = max(sell[t], buy[t] + p)
    return sell[k]`,
  examples: [
    { label: 'k = 2, short', input: { k: 2, prices: [2, 4, 1] } },
    { label: 'k = 2', input: { k: 2, prices: [3, 2, 6, 5, 0, 3] } },
    { label: 'k = 3', input: { k: 3, prices: [1, 4, 2, 6, 3, 8, 5, 9] } },
  ],
  visualize(input) {
    const k = integer(input, 'k', 1, 5)
    const prices = numArray(input, 'prices', 1, 14)
    const { frames, push } = recorder()
    const buy = Array<number>(k + 1).fill(-Infinity), sell = Array<number>(k + 1).fill(0)
    const idx = Array.from({ length: k + 1 }, (_, t) => `t${t}`)
    const snap = (note: string, line: number, i?: number) => push({ note, line, array: { values: prices, tones: i !== undefined ? { [i]: 'active' } : {} }, aux: [{ kind: 'row', label: 'buy[t]: holding share t', values: buy.map(fmt), index: idx }, { kind: 'row', label: 'sell[t]: after t sales', values: [...sell], index: idx }] })
    snap(`Up to ${k} transaction${k === 1 ? '' : 's'}. No holdings yet.`, 3)
    prices.forEach((p, i) => {
      for (let t = 1; t <= k; t++) { buy[t] = Math.max(buy[t], sell[t - 1] - p); sell[t] = Math.max(sell[t], buy[t] + p) }
      snap(`Day ${i}, price ${p}: every transaction level t buys from sell[t−1] or sells into sell[t].`, 7, i)
    })
    snap(`Best with at most ${k} trade${k === 1 ? '' : 's'}: ${sell[k]}.`, 8)
    frames[frames.length - 1].vars = { result: sell[k] }
    return frames
  },
}
