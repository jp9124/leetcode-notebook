import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const rob: Problem = {
  id: 198,
  slug: 'house-robber',
  title: 'House Robber',
  difficulty: 'Medium',
  category: 'Dynamic Programming',
  prompt: '`nums[i]` is the money in house i along a street. You can\'t rob two adjacent houses. Return the most money you can take.',
  intuition: 'At each house you have two choices: skip it, and keep the best total up to the previous house; or rob it, and add its money to the best total up to two houses back. best(i) = max(best(i−1), best(i−2) + nums[i]). Each step only needs those two numbers.',
  steps: [
    '`prev` = best up to house i−2, `cur` = best up to house i−1 (both start at 0).',
    'For each house n: new cur = max(cur, prev + n), and prev becomes the old cur.',
    'cur holds the answer.',
  ],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['dynamic-programming', 'min-max'],
  pitfalls: ['Robbing every other house (all even or all odd indices) is not always optimal: [2, 1, 1, 2] → 4.'],
  code: `def rob(nums):
    prev, cur = 0, 0   # best up to i-2, best up to i-1
    for n in nums:
        prev, cur = cur, max(cur, prev + n)
    return cur`,
  examples: [
    { label: 'Classic', input: { nums: [2, 7, 9, 3, 1] } },
    { label: 'Not alternating', input: { nums: [2, 1, 1, 2] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 12)
    if (nums.some((x) => x < 0)) throw new Error('money must be non-negative')
    const { frames, push } = recorder()
    let prev = 0, cur = 0
    const best: (number | null)[] = nums.map(() => null)
    const take: boolean[] = []
    push({ note: 'Nothing robbed yet.', line: 2, array: { values: nums, bars: true }, aux: [{ kind: 'row', label: 'best total up to house i', values: best }], vars: { prev, cur } })
    nums.forEach((n, i) => {
      const robIt = prev + n > cur
      push({ note: `House ${i} ($${n}): rob it → ${prev} + ${n} = ${prev + n}, or skip it → ${cur}.`, line: 4, array: { values: nums, bars: true, tones: { [i]: 'active' }, pointers: { i } }, aux: [{ kind: 'row', label: 'best total up to house i', values: best }], vars: { prev, cur } })
      ;[prev, cur] = [cur, Math.max(cur, prev + n)]
      best[i] = cur
      take[i] = robIt
      push({ note: robIt ? `Robbing house ${i} is better: best = ${cur}.` : `Skipping house ${i} is better: best stays ${cur}.`, line: 4, array: { values: nums, bars: true, tones: { [i]: robIt ? 'found' : 'muted' }, pointers: { i } }, aux: [{ kind: 'row', label: 'best total up to house i', values: best, hot: i }], vars: { prev, cur } })
    })
    // reconstruct chosen houses
    const chosen: Record<number, Tone> = {}
    for (let i = nums.length - 1; i >= 0;) {
      const without = i > 0 ? best[i - 1]! : 0
      if (best[i]! > without) { chosen[i] = 'found'; i -= 2 } else i--
    }
    push({ note: `Maximum = ${cur} (the highlighted houses).`, line: 5, array: { values: nums, bars: true, tones: chosen }, aux: [{ kind: 'row', label: 'best total up to house i', values: best }], vars: { result: cur } })
    return frames
  },
}
