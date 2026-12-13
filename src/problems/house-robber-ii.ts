import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const robCircle: Problem = {
  id: 213,
  slug: 'house-robber-ii',
  title: 'House Robber II',
  difficulty: 'Medium',
  category: 'Dynamic Programming',
  prompt: 'Same as House Robber, but the houses form a circle: the first and last houses are neighbours.',
  intuition: 'The circle only adds one rule: you can\'t take both the first and the last house. So at least one of them is skipped. Solve the straight-line problem twice, once without the last house and once without the first, and take the better result.',
  steps: [
    'With a single house, rob it.',
    'Run the House Robber line solution on nums[:-1] (drop the last house).',
    'Run it on nums[1:] (drop the first house).',
    'Return the larger of the two.',
  ],
  time: 'O(n)',
  space: 'O(1) (slices aside)',
  concepts: ['dynamic-programming'],
  pitfalls: ['Don\'t forget the single-house case. Both slices would be empty and give 0.'],
  code: `def rob(nums):
    if len(nums) == 1:
        return nums[0]
    return max(rob_line(nums[:-1]), rob_line(nums[1:]))

def rob_line(houses):
    prev, cur = 0, 0
    for n in houses:
        prev, cur = cur, max(cur, prev + n)
    return cur`,
  examples: [
    { label: 'Ends conflict', input: { nums: [2, 3, 2] } },
    { label: 'Classic', input: { nums: [1, 2, 3, 1] } },
    { label: 'Bigger', input: { nums: [4, 1, 2, 7, 5, 3, 1] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 12)
    if (nums.some((x) => x < 0)) throw new Error('money must be non-negative')
    const { frames, push } = recorder()
    if (nums.length === 1) {
      push({ note: 'Only one house: rob it.', line: 3, array: { values: nums, bars: true, tones: { 0: 'found' } }, vars: { result: nums[0] } })
      return frames
    }
    const results: number[] = []
    for (const [skip, lo, hi, label] of [[nums.length - 1, 0, nums.length - 2, 'Pass 1: drop the last house'], [0, 1, nums.length - 1, 'Pass 2: drop the first house']] as const) {
      let prev = 0, cur = 0
      const base: Record<number, Tone> = { [skip]: 'muted' }
      push({ note: `${label}, so the ends can't both be robbed.`, line: 4, array: { values: nums, bars: true, tones: base, window: [lo, hi] }, vars: { pass: results.length + 1 } })
      for (let i = lo; i <= hi; i++) {
        const n = nums[i]
        const take = prev + n > cur
        ;[prev, cur] = [cur, Math.max(cur, prev + n)]
        push({ note: `House ${i} ($${n}): ${take ? `rob it → ${cur}` : `skip it → stays ${cur}`}.`, line: 9, array: { values: nums, bars: true, tones: { ...base, [i]: take ? 'found' : 'active' }, window: [lo, hi], pointers: { i } }, vars: { prev, cur } })
      }
      results.push(cur)
      push({ note: `${label} → ${cur}.`, line: 10, array: { values: nums, bars: true, tones: base, window: [lo, hi] }, vars: { 'pass result': cur } })
    }
    const ans = Math.max(...results)
    push({ note: `max(${results[0]}, ${results[1]}) = ${ans}.`, line: 4, array: { values: nums, bars: true }, vars: { result: ans } })
    return frames
  },
}
