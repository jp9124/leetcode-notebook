import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const minSubArrayLen: Problem = {
  id: 209,
  slug: 'minimum-size-subarray-sum',
  title: 'Minimum Size Subarray Sum',
  difficulty: 'Medium',
  category: 'Sliding Window',
  prompt: 'Given positive integers `nums` and a `target`, return the length of the shortest contiguous subarray whose sum is ≥ target, or 0 if there is none.',
  intuition: 'All values are positive, so growing the window only increases the sum and shrinking it only decreases it. That makes a variable-size sliding window valid. Extend hi one step at a time. Whenever the sum reaches the target, record the length and shrink from lo while it still qualifies. Each index enters and leaves the window once.',
  steps: ['Add nums[hi] to total.', 'While total ≥ target: record hi − lo + 1, then remove nums[lo] and move lo right.', 'Return the best length, or 0 if none qualified.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['sliding-window', 'two-pointers'],
  pitfalls: ['This only works because the values are positive. With negatives you need prefix sums and a monotonic deque.', 'Record the length inside the while loop, before shrinking.'],
  code: `def minSubArrayLen(target, nums):
    best = float('inf')
    total = lo = 0
    for hi, x in enumerate(nums):
        total += x
        while total >= target:         # shrink while the window still qualifies
            best = min(best, hi - lo + 1)
            total -= nums[lo]
            lo += 1
    return 0 if best == float('inf') else best`,
  examples: [
    { label: 'Target 7', input: { target: 7, nums: [2, 3, 1, 2, 4, 3] } },
    { label: 'Single', input: { target: 4, nums: [1, 4, 4] } },
    { label: 'Impossible', input: { target: 11, nums: [1, 1, 1, 1, 1, 1, 1, 1] } },
  ],
  visualize(input) {
    const target = integer(input, 'target', 1, 1000), nums = numArray(input, 'nums', 1, 14)
    if (nums.some((x) => x < 1)) throw new Error('nums must be positive')
    const { frames, push } = recorder()
    let best = Infinity, total = 0, lo = 0
    const snap = (note: string, line: number, hi: number, t: Tone = 'active') => push({ note, line, array: { values: nums, window: [lo, hi], tones: Object.fromEntries([...Array(Math.max(0, hi - lo + 1)).keys()].map((k) => [lo + k, t])), pointers: { lo, hi } }, vars: { total, best: best === Infinity ? '∞' : best } })
    nums.forEach((x, hi) => {
      total += x
      snap(`Add ${x}: the window sum is ${total}.`, 5, hi, total >= target ? 'found' : 'active')
      while (total >= target) {
        best = Math.min(best, hi - lo + 1)
        snap(`${total} ≥ ${target}: length ${hi - lo + 1} qualifies. best = ${best}. Drop ${nums[lo]} from the left.`, 7, hi, 'found')
        total -= nums[lo]; lo++
      }
    })
    const res = best === Infinity ? 0 : best
    push({ note: res ? `The shortest qualifying length is ${res}.` : `No subarray reaches ${target}, so 0.`, line: 10, array: { values: nums }, vars: { result: res } })
    return frames
  },
}
