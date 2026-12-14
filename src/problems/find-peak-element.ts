import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const findPeakElement: Problem = {
  id: 162,
  slug: 'find-peak-element',
  title: 'Find Peak Element',
  difficulty: 'Medium',
  category: 'Binary Search',
  prompt: 'A peak is an element strictly greater than its neighbours, and the ends count −∞ beyond the array. Adjacent values are never equal. Return the index of any peak in O(log n).',
  intuition: 'Look at the slope at mid. If nums[mid] < nums[mid + 1], you\'re walking uphill to the right. Keep going right and the values either rise to the end (the last element is a peak, since −∞ follows it) or turn down somewhere (a peak). Either way, a peak exists right of mid. Otherwise mid is on a downhill, and by the same argument mid or something to its left is a peak. Each step halves the range even though the array isn\'t sorted.',
  steps: ['lo = 0, hi = n − 1.', 'mid = (lo + hi) // 2. If nums[mid] < nums[mid + 1]: lo = mid + 1. Else hi = mid.', 'When lo == hi, that index is a peak.'],
  time: 'O(log n)',
  space: 'O(1)',
  concepts: ['binary-search'],
  pitfalls: ['Use `while lo < hi` with hi = mid, so mid + 1 is always in bounds.', 'Binary search needs a rule that tells you which half to keep, not a sorted array. Here the slope is that rule.'],
  code: `def findPeakElement(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:  # uphill to the right: a peak lies right
            lo = mid + 1
        else:                          # downhill: mid or something left is a peak
            hi = mid
    return lo`,
  examples: [
    { label: 'Single peak', input: { nums: [1, 2, 3, 1] } },
    { label: 'Two peaks', input: { nums: [1, 2, 1, 3, 5, 6, 4] } },
    { label: 'Rising', input: { nums: [1, 2, 3, 4, 5] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 14)
    if (nums.some((v, i) => i && v === nums[i - 1])) throw new Error('adjacent values must differ')
    const { frames, push } = recorder()
    let lo = 0, hi = nums.length - 1
    const arr = (mid?: number, found = false) => {
      const tones: Record<number, Tone> = {}
      nums.forEach((_, x) => { tones[x] = x < lo || x > hi ? 'muted' : 'default' as Tone })
      if (mid !== undefined) { tones[mid] = found ? 'found' : 'active'; if (!found) tones[mid + 1] = 'compare' }
      return { values: nums, tones, bars: true, pointers: { lo, hi, ...(mid !== undefined && !found ? { mid } : {}) } }
    }
    push({ note: 'Search the whole array. Beyond each end counts as −∞.', line: 2, array: arr(), vars: { lo, hi } })
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2)
      if (nums[mid] < nums[mid + 1]) { push({ note: `${nums[mid]} < ${nums[mid + 1]}: uphill to the right, so a peak lies right of mid.`, line: 6, array: arr(mid), vars: { lo, hi, mid } }); lo = mid + 1 }
      else { push({ note: `${nums[mid]} > ${nums[mid + 1]}: downhill, so mid or something to its left is a peak.`, line: 8, array: arr(mid), vars: { lo, hi, mid } }); hi = mid }
    }
    push({ note: `lo == hi == ${lo}: ${nums[lo]} is a peak.`, line: 9, array: arr(lo, true), vars: { result: lo } })
    return frames
  },
}
