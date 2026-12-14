import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const maxSubarraySumCircular: Problem = {
  id: 918,
  slug: 'maximum-sum-circular-subarray',
  title: 'Maximum Sum Circular Subarray',
  difficulty: 'Medium',
  category: "Kadane's Algorithm",
  prompt: 'Given a circular integer array (the end wraps around to the start), return the maximum possible sum of a non-empty subarray. Each element may be used at most once.',
  intuition: 'The best subarray either stays in the middle, which plain Kadane finds, or wraps around the end. A wrapping subarray is the whole array minus a middle chunk, so its best sum is total − (minimum subarray sum). Run Kadane for the maximum and for the minimum in the same pass. One catch: if every number is negative, the minimum subarray is the whole array, and total − min would mean taking an empty subarray. Return the plain maximum in that case.',
  steps: ['Track cur_max and best_max (Kadane), and cur_min and best_min (Kadane for the minimum), plus total.', 'For each x: cur_max = max(cur_max + x, x), cur_min = min(cur_min + x, x), then update both bests.', 'If best_max < 0, every number is negative: return best_max.', 'Otherwise return max(best_max, total − best_min).'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['kadane', 'min-max'],
  pitfalls: ['In the all-negative case, total − best_min = 0, which is the empty subarray. That isn\'t allowed.'],
  code: `def maxSubarraySumCircular(nums):
    total = 0
    cur_max = cur_min = 0
    best_max, best_min = nums[0], nums[0]
    for x in nums:
        cur_max = max(cur_max + x, x)
        best_max = max(best_max, cur_max)
        cur_min = min(cur_min + x, x)
        best_min = min(best_min, cur_min)
        total += x
    if best_max < 0:
        return best_max                 # all negative
    return max(best_max, total - best_min)`,
  examples: [
    { label: 'Middle wins', input: { nums: [1, -2, 3, -2] } },
    { label: 'Wraps around', input: { nums: [5, -3, 5] } },
    { label: 'All negative', input: { nums: [-3, -2, -3] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 14)
    const { frames, push } = recorder()
    let total = 0, curMax = 0, curMin = 0, bestMax = nums[0], bestMin = nums[0]
    nums.forEach((x, i) => {
      curMax = Math.max(curMax + x, x); bestMax = Math.max(bestMax, curMax)
      curMin = Math.min(curMin + x, x); bestMin = Math.min(bestMin, curMin)
      total += x
      push({ note: `Add ${x}. The best run ending here has sum ${curMax}, the worst has sum ${curMin}.`, line: 9, array: { values: nums, tones: { [i]: 'active' } }, vars: { cur_max: curMax, best_max: bestMax, cur_min: curMin, best_min: bestMin, total } })
    })
    let result: number
    if (bestMax < 0) {
      result = bestMax
      push({ note: `Every number is negative, so the answer is the largest single element: ${result}.`, line: 12, array: { values: nums }, vars: { result } })
    } else {
      result = Math.max(bestMax, total - bestMin)
      push({ note: `Middle run: ${bestMax}. Wrapping run: total ${total} − worst middle chunk ${bestMin} = ${total - bestMin}. The answer is ${result}.`, line: 13, array: { values: nums }, vars: { result } })
    }
    return frames
  },
}
