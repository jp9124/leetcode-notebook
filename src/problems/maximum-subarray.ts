import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const maxSubArray: Problem = {
  id: 53,
  slug: 'maximum-subarray',
  title: 'Maximum Subarray',
  difficulty: 'Medium',
  category: 'Array',
  prompt: 'Given an integer array `nums`, find the contiguous non-empty subarray with the largest sum and return that sum.',
  intuition: 'Carry a running sum. Whenever it goes negative it can only hurt whatever comes next, so throw it away and start fresh. That one decision, "extend or restart", is Kadane\'s algorithm.',
  steps: [
    '`cur` = best sum of a subarray ending at the current index; `best` = best seen anywhere.',
    'For each n: `cur = max(n, cur + n)`. Either extend the previous run or start over at n.',
    'Update `best = max(best, cur)`.',
  ],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['kadane', 'dynamic-programming', 'min-max'],
  pitfalls: ['Start with nums[0], not 0. When every number is negative, the answer is the largest negative.'],
  code: `def maxSubArray(nums):
    cur = best = nums[0]
    for n in nums[1:]:
        cur = max(n, cur + n)
        best = max(best, cur)
    return best`,
  examples: [
    { label: 'Classic', input: { nums: [-2, 1, -3, 4, -1, 2, 1, -5, 4] } },
    { label: 'All negative', input: { nums: [-3, -1, -4] } },
    { label: 'Restart late', input: { nums: [2, -5, 3, 4, -1, 5] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums')
    const { frames, push } = recorder()
    let cur = nums[0], best = nums[0], start = 0
    let bestRange: [number, number] = [0, 0]
    const arr = (i: number) => {
      const tones: Record<number, any> = {}
      for (let k = bestRange[0]; k <= bestRange[1]; k++) tones[k] = 'found'
      tones[i] = 'active'
      return { values: nums, tones, window: [start, i] as [number, number], pointers: { i } }
    }
    push({ note: `Start: cur = best = ${cur}. The box marks the run that cur is summing.`, line: 2, array: arr(0), vars: { cur, best } })
    for (let i = 1; i < nums.length; i++) {
      const n = nums[i]
      push({ note: `n = ${n}. Extend (${cur} + ${n} = ${cur + n}) or restart at ${n}?`, line: 3, array: arr(i - 1), vars: { n, cur, best } })
      if (n > cur + n) { start = i; cur = n; push({ note: `Restarting is better: the old run summed to a negative. cur = ${cur}.`, line: 4, array: arr(i), vars: { n, cur, best } }) }
      else { cur = cur + n; push({ note: `Extending is better. cur = ${cur}.`, line: 4, array: arr(i), vars: { n, cur, best } }) }
      if (cur > best) { best = cur; bestRange = [start, i]; push({ note: `New best: ${best}.`, line: 5, array: arr(i), vars: { n, cur, best } }) }
      else push({ note: `cur (${cur}) doesn't beat best (${best}).`, line: 5, array: arr(i), vars: { n, cur, best } })
    }
    const tones: Record<number, any> = {}
    for (let k = bestRange[0]; k <= bestRange[1]; k++) tones[k] = 'found'
    push({ note: `Answer: ${best} (indices ${bestRange[0]}–${bestRange[1]}).`, line: 6, array: { values: nums, tones }, vars: { result: best } })
    return frames
  },
}
