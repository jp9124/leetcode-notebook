import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const maxProfitCooldown: Problem = {
  id: 309,
  slug: 'best-time-to-buy-and-sell-stock-with-cooldown',
  title: 'Best Time to Buy and Sell Stock with Cooldown',
  difficulty: 'Medium',
  category: '2-D Dynamic Programming',
  prompt: 'You may complete as many buy and sell transactions as you like, holding at most one share at a time. After you sell, you cannot buy on the next day (a cooldown). Return the maximum profit.',
  intuition: 'Each day ends in one of three states. hold: you own a share. sold: you sold today, so tomorrow is a cooldown. rest: you own nothing and are free to buy. Track the best profit for each state. hold either keeps its share or buys out of rest. sold must come from hold. rest comes from rest or from yesterday\'s sold.',
  steps: ['hold = −∞, sold = rest = 0.', 'For each price p, update all three at once: hold = max(hold, rest − p), sold = hold + p, rest = max(rest, sold).', 'Answer: max(sold, rest).'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['dynamic-programming'],
  pitfalls: ['Update all three with the previous day\'s values (Python\'s tuple assignment does this for you).', 'Buying comes from rest, never from sold. That is where the cooldown is enforced.'],
  code: `def maxProfit(prices):
    hold, sold, rest = float('-inf'), 0, 0
    for p in prices:
        hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)
    return max(sold, rest)`,
  examples: [{ label: 'Classic', input: { prices: [1, 2, 3, 0, 2] } }, { label: 'Wavy', input: { prices: [2, 1, 4, 5, 2, 9, 7] } }],
  visualize(input) {
    const prices = numArray(input, 'prices', 1, 10)
    const fmt = (x: number) => (x === -Infinity ? '−∞' : x)
    const H: (number | string)[] = [], S: (number | string)[] = [], Rr: (number | string)[] = []
    let hold = -Infinity, sold = 0, rest = 0
    const { frames, push } = recorder()
    const snap = (note: string, line: number, d?: number) => push({ note, line, array: { label: 'prices', values: prices, pointers: d !== undefined ? { day: d } : {} }, grids: [{ label: 'best profit ending each day in each state', cells: [H, S, Rr], rowHead: ['hold', 'sold', 'rest'], colHead: prices.map((_, i) => i), tones: d !== undefined ? { [`0,${d}`]: 'active', [`1,${d}`]: 'active', [`2,${d}`]: 'active' } : {} }], vars: { hold: fmt(hold), sold, rest } })
    snap('Before day 0 we can\'t be holding anything (−∞). Sold and rest are 0.', 2)
    prices.forEach((p, d) => {
      const nh = Math.max(hold, rest - p), ns = hold + p, nr = Math.max(rest, sold)
      const why = `hold = max(keep ${fmt(hold)}, buy ${rest}−${p}) = ${nh}. sold = ${fmt(hold)}+${p} = ${fmt(ns)}. rest = max(${rest}, ${sold}) = ${nr}.`
      hold = nh; sold = ns; rest = nr
      H.push(fmt(hold)); S.push(fmt(sold)); Rr.push(rest)
      snap(`Day ${d} (price ${p}): ${why}`, 4, d)
    })
    const res = Math.max(sold, rest)
    snap(`Best is to end without a share: max(sold, rest) = ${res}.`, 5)
    frames[frames.length - 1].vars = { result: res }
    return frames
  },
}
