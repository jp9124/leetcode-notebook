import type { Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const maxProfitFee: Problem = {
  id: 714,
  slug: 'best-time-to-buy-and-sell-stock-with-transaction-fee',
  title: 'Best Time to Buy and Sell Stock with Transaction Fee',
  difficulty: 'Medium',
  category: 'DP - Multidimensional',
  prompt: 'You may complete as many transactions as you like, but each sale costs `fee` and you can hold at most one share at a time. Return the maximum profit.',
  intuition: 'Two states per day. `hold` is the best profit so far while owning a share, and `cash` is the best profit while owning none. Each day you either keep your state or switch: buying moves cash to hold (pay p), and selling moves hold to cash (earn p and pay the fee). Only yesterday\'s values matter, so two variables are enough.',
  steps: ['Day 0: hold = −prices[0], cash = 0.', 'Each day: hold = max(hold, cash − p) and cash = max(cash, hold + p − fee).', 'Return cash, since ending with a share is never better.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['dynamic-programming', 'greedy'],
  pitfalls: ['Charge the fee once per round trip, either on the buy or on the sell, never both.', 'Updating cash with the new hold is safe, because buying and selling on the same day loses the fee and never wins.'],
  code: `def maxProfit(prices, fee):
    hold, cash = -prices[0], 0          # best profit holding a share / holding none
    for p in prices[1:]:
        hold = max(hold, cash - p)      # keep holding, or buy today
        cash = max(cash, hold + p - fee)   # keep cash, or sell today (pay the fee)
    return cash`,
  examples: [
    { label: 'Fee 2', input: { prices: [1, 3, 2, 8, 4, 9], fee: 2 } },
    { label: 'Fee 3', input: { prices: [1, 3, 7, 5, 10, 3], fee: 3 } },
  ],
  visualize(input) {
    const prices = numArray(input, 'prices', 1, 12)
    const fee = integer(input, 'fee', 0, 1000)
    const { frames, push } = recorder()
    let hold = -prices[0], cash = 0
    const H: number[] = [hold], C: number[] = [cash]
    const snap = (note: string, line: number, d: number) => push({ note, line, array: { label: 'prices', values: prices, tones: { [d]: 'active' }, pointers: { day: d } }, aux: [{ kind: 'row', label: 'hold', values: [...H], hot: d }, { kind: 'row', label: 'cash', values: [...C], hot: d }], vars: { hold, cash, fee } })
    snap(`Day 0: buying costs ${prices[0]}, so hold = −${prices[0]}. Not buying leaves cash = 0.`, 2, 0)
    for (let d = 1; d < prices.length; d++) {
      const p = prices[d]
      const buy = cash - p
      const nh = Math.max(hold, buy)
      const bought = buy > hold
      hold = nh; H.push(hold)
      snap(bought ? `Buy at ${p}: cash − ${p} = ${buy} beats the old hold, so hold = ${hold}.` : `Keep holding: buying at ${p} would give ${buy}, which is no better. hold = ${hold}.`, 4, d)
      const sell = hold + p - fee
      const sold = sell > cash
      cash = Math.max(cash, sell); C.push(cash)
      snap(sold ? `Sell at ${p}: hold + ${p} − fee ${fee} = ${sell} beats the old cash. cash = ${cash}.` : `Selling at ${p} would give ${sell}, which is no better. Keep cash = ${cash}.`, 5, d)
    }
    frames[frames.length - 1].vars = { hold, cash, result: cash }
    return frames
  },
}
