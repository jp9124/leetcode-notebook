import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

const fmt = (x: number) => (x === -Infinity ? '−∞' : x)

export const maxProfitIII: Problem = {
  id: 123,
  slug: 'best-time-to-buy-and-sell-stock-iii',
  title: 'Best Time to Buy and Sell Stock III',
  difficulty: 'Hard',
  category: 'Multidimensional DP',
  prompt: 'Given daily stock prices, return the maximum profit with at most two transactions. You must sell before you buy again.',
  intuition: 'Track the best balance in each of four states as the days pass: after the first buy, after the first sell, after the second buy, after the second sell. Each state either keeps yesterday\'s value or acts today, starting from the previous state. Updating them in order on the same day is safe, because buying and selling on the same day nets zero and changes nothing.',
  steps: ['buy1 = buy2 = −∞, sell1 = sell2 = 0.', 'For each price p: buy1 = max(buy1, −p), sell1 = max(sell1, buy1 + p).', 'buy2 = max(buy2, sell1 − p), sell2 = max(sell2, buy2 + p).', 'Return sell2. It covers zero or one transaction too.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['dynamic-programming'],
  pitfalls: ['Two separate greedy best trades can overlap. The state machine handles their order correctly.'],
  code: `def maxProfit(prices):
    buy1 = buy2 = float('-inf')
    sell1 = sell2 = 0
    for p in prices:
        buy1 = max(buy1, -p)            # best balance holding share #1
        sell1 = max(sell1, buy1 + p)    # ... after selling it
        buy2 = max(buy2, sell1 - p)     # ... holding share #2
        sell2 = max(sell2, buy2 + p)    # ... after selling it
    return sell2`,
  examples: [
    { label: 'Two trades', input: { prices: [3, 3, 5, 0, 0, 3, 1, 4] } },
    { label: 'Rising', input: { prices: [1, 2, 3, 4, 5] } },
    { label: 'Falling', input: { prices: [7, 6, 4, 3, 1] } },
  ],
  visualize(input) {
    const prices = numArray(input, 'prices', 1, 14)
    const { frames, push } = recorder()
    let buy1 = -Infinity, buy2 = -Infinity, sell1 = 0, sell2 = 0
    push({ note: 'Nothing held yet. A buy state starts at −∞, and a sell state at 0 (doing nothing).', line: 3, array: { values: prices }, vars: { buy1: fmt(buy1), sell1, buy2: fmt(buy2), sell2 } })
    prices.forEach((p, i) => {
      buy1 = Math.max(buy1, -p); sell1 = Math.max(sell1, buy1 + p)
      buy2 = Math.max(buy2, sell1 - p); sell2 = Math.max(sell2, buy2 + p)
      push({ note: `Day ${i}, price ${p}: each state keeps its value or acts today.`, line: 8, array: { values: prices, tones: { [i]: 'active' } }, vars: { buy1, sell1, buy2, sell2 } })
    })
    push({ note: `Best profit with at most two trades: ${sell2}.`, line: 9, array: { values: prices }, vars: { result: sell2 } })
    return frames
  },
}
